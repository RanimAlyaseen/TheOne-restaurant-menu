import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { StaticMenuRepository, type MenuRepository } from '../data/repository';
import { buildGroupViews } from '../lib/menu';
import { MenuContext, type MenuState } from './menuContext';

const defaultRepository = new StaticMenuRepository();

export function MenuProvider({
  children,
  repository = defaultRepository,
  branchId = 'demo',
}: {
  children: ReactNode;
  repository?: MenuRepository;
  branchId?: string;
}) {
  const [state, setState] = useState<MenuState>(() => {
    const menu = repository.getMenuSync?.(branchId);
    return menu ? { status: 'ready', menu, groups: buildGroupViews(menu) } : { status: 'loading' };
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Data that was available synchronously is already in state.
    if (attempt === 0 && repository.getMenuSync?.(branchId)) return;
    let cancelled = false;
    repository
      .getMenu(branchId)
      .then((menu) => {
        if (!cancelled) setState({ status: 'ready', menu, groups: buildGroupViews(menu) });
      })
      .catch((error: unknown) => {
        if (!cancelled) setState({ status: 'error', error });
      });
    return () => {
      cancelled = true;
    };
  }, [repository, branchId, attempt]);

  const retry = useCallback(() => {
    setState({ status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  const value = useMemo(() => ({ state, retry }), [state, retry]);
  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

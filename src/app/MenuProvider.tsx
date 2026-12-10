import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { StaticMenuRepository, type MenuRepository } from '../data/repository';
import { defaultEditsStore, type EditsStore } from '../data/editsStore';
import { EMPTY_EDITS, type MenuEdits } from '../domain/edits';
import type { MenuSnapshot } from '../domain/types';
import { applyEdits } from '../lib/edits';
import { buildGroupViews } from '../lib/menu';
import { MenuContext, type MenuState } from './menuContext';

const defaultRepository = new StaticMenuRepository();

export function MenuProvider({
  children,
  repository = defaultRepository,
  editsStore = defaultEditsStore,
  branchId = 'demo',
}: {
  children: ReactNode;
  repository?: MenuRepository;
  editsStore?: EditsStore;
  branchId?: string;
}) {
  // The first render uses the menu without admin changes, so it matches the
  // prerendered HTML; the changes are laid on top right after (ADR-024).
  const [base, setBase] = useState<
    | { status: 'loading' }
    | { status: 'error'; error: unknown }
    | { status: 'ready'; menu: MenuSnapshot }
  >(() => {
    const menu = repository.getMenuSync?.(branchId);
    return menu ? { status: 'ready', menu } : { status: 'loading' };
  });
  const [edits, setEdits] = useState<MenuEdits>(EMPTY_EDITS);
  const [editsReady, setEditsReady] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    // Data that was available synchronously is already in state.
    if (attempt === 0 && repository.getMenuSync?.(branchId)) return;
    let cancelled = false;
    repository
      .getMenu(branchId)
      .then((menu) => {
        if (!cancelled) setBase({ status: 'ready', menu });
      })
      .catch((error: unknown) => {
        if (!cancelled) setBase({ status: 'error', error });
      });
    return () => {
      cancelled = true;
    };
  }, [repository, branchId, attempt]);

  useEffect(() => {
    let cancelled = false;
    editsStore
      .load()
      .then((e) => {
        if (!cancelled) setEdits(e);
      })
      // Admin changes are an extra layer: without them the printed menu still shows.
      .catch(() => undefined)
      .finally(() => {
        if (!cancelled) setEditsReady(true);
      });
    const unsubscribe = editsStore.subscribe(setEdits);
    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [editsStore]);

  const state = useMemo<MenuState>(() => {
    if (base.status !== 'ready') return base;
    const menu = applyEdits(base.menu, edits);
    return { status: 'ready', menu, groups: buildGroupViews(menu), base: base.menu };
  }, [base, edits]);

  const retry = useCallback(() => {
    setBase({ status: 'loading' });
    setAttempt((n) => n + 1);
  }, []);

  const value = useMemo(
    () => ({ state, retry, edits, editsReady, editsStore }),
    [state, retry, edits, editsReady, editsStore],
  );
  return <MenuContext.Provider value={value}>{children}</MenuContext.Provider>;
}

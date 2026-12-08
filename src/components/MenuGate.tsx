import type { ReactNode } from 'react';
import { useMenuState } from '../app/menuContext';
import type { MenuSnapshot } from '../domain/types';
import { useI18n } from '../i18n/context';
import type { GroupView } from '../lib/menu';

/** Renders loading and error states so pages only deal with a ready menu. */
export function MenuGate({
  children,
}: {
  children: (menu: MenuSnapshot, groups: GroupView[]) => ReactNode;
}) {
  const { state, retry } = useMenuState();
  const { t } = useI18n();

  if (state.status === 'loading') {
    return (
      <p role="status" className="mx-auto max-w-6xl px-4 py-16 text-center text-muted">
        {t('loading')}
      </p>
    );
  }
  if (state.status === 'error') {
    return (
      <div role="alert" className="mx-auto max-w-md px-4 py-16 text-center">
        <h1 className="font-display text-2xl font-bold">{t('error.title')}</h1>
        <p className="mt-2 text-muted">{t('error.body')}</p>
        <button
          type="button"
          onClick={retry}
          className="mt-6 min-h-12 rounded-full bg-cream px-6 font-semibold text-ink"
        >
          {t('error.retry')}
        </button>
      </div>
    );
  }
  return <>{children(state.menu, state.groups)}</>;
}

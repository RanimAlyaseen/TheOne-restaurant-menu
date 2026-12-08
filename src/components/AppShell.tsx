import { useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { useI18n } from '../i18n/context';
import { Icon } from './Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Wordmark } from './Wordmark';

/**
 * After an in-app navigation, move focus to the new page's heading so screen
 * reader users hear where they are (focus otherwise stays on a link that no
 * longer exists). Not on the first load, and not for #section jumps.
 */
function useFocusHeadingOnNavigate() {
  const { pathname } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const h1 = document.querySelector<HTMLElement>('#main h1');
    if (!h1) return;
    if (!h1.hasAttribute('tabindex')) h1.setAttribute('tabindex', '-1');
    h1.focus({ preventScroll: true });
  }, [pathname]);
}

export function AppShell({ children }: { children: ReactNode }) {
  const { locale, t } = useI18n();
  useFocusHeadingOnNavigate();
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-cream focus:px-4 focus:py-2 focus:text-ink"
      >
        {t('app.skipToContent')}
      </a>

      <p className="bg-brand px-4 py-1.5 text-center text-xs font-medium text-white">
        <Link to={`/${locale}/info#about`} className="underline-offset-2 hover:underline">
          <Icon name="info" className="me-1 inline size-3.5 align-[-2px]" />
          {t('concept.badge')}
        </Link>
      </p>

      <header className="border-b border-line bg-ink">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3">
          <Link to={`/${locale}`} className="min-w-0 rounded-md">
            <Wordmark compact />
          </Link>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              to={`/${locale}?focus=search`}
              className="hidden size-10 place-items-center rounded-full border border-line text-muted hover:text-cream min-[360px]:grid"
              aria-label={t('home.searchLabel')}
            >
              <Icon name="search" className="size-5" />
            </Link>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="mt-12 border-t border-line px-4 py-6 text-center text-xs text-subtle">
        <p>
          {t('footer.by')} ·{' '}
          <Link to={`/${locale}/info`} className="underline underline-offset-2">
            {t('home.info')}
          </Link>
        </p>
      </footer>
    </div>
  );
}

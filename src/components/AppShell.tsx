import { useEffect, useRef, type ReactNode } from 'react';
import { Link, useLocation } from 'react-router';
import { useI18n } from '../i18n/context';
import { Icon } from './Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Wordmark } from './Wordmark';
import { AUTHOR, BRAND_NAME, BRAND_TAGLINE, COPYRIGHT_YEAR } from '../brand';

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
  const header = useRef<HTMLElement>(null);
  // Publish the sticky header's height so the menu tabs can sit right under it.
  useEffect(() => {
    const el = header.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() =>
      document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`),
    );
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-50 focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
      >
        {t('app.skipToContent')}
      </a>

      {
        <header
          ref={header}
          data-sticky-bar
          className="sticky top-0 z-30 border-b border-line bg-ink"
        >
          <div className="mx-auto flex min-h-14 max-w-7xl flex-wrap items-center justify-between gap-x-2 ps-4 pe-2 sm:px-6">
            <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
              <Link
                to={`/${locale}`}
                className="block shrink-0"
                aria-label={`${BRAND_NAME} ${BRAND_TAGLINE.toLowerCase()}, ${t('menu.backToMenu')}`}
              >
                <Wordmark />
              </Link>
              <Link
                to={`/${locale}/info#about`}
                title={t('concept.badge')}
                className="kicker shrink-0 border border-brand-text/70 px-1 py-px !text-[0.5625rem] text-brand-text hover:bg-brand hover:text-white"
              >
                {t('concept.short')}
                <span className="sr-only"> · {t('concept.badge')}</span>
              </Link>
            </div>

            <div className="ms-auto flex flex-wrap items-center justify-end">
              <Link
                to={`/${locale}?focus=search`}
                className="hidden size-11 place-items-center text-muted hover:text-cream min-[340px]:grid"
                aria-label={t('home.searchLabel')}
              >
                <Icon name="search" className="size-5" />
              </Link>
              <Link
                to={`/${locale}`}
                className="grid size-11 place-items-center text-muted hover:text-cream"
                aria-label={t('nav.home')}
              >
                <Icon name="home" className="size-5" />
              </Link>
              <LanguageSwitcher />
            </div>
          </div>
        </header>
      }

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {children}
      </main>

      <footer className="pattern mt-16 border-t border-line px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <Wordmark />
          <p className="mt-3 text-xs text-subtle">
            {t('footer.by', { year: COPYRIGHT_YEAR, author: AUTHOR })}
          </p>
          <p className="mt-1 text-xs text-subtle">
            <Link to={`/${locale}/info`} className="underline underline-offset-2 hover:text-cream">
              {t('home.info')}
            </Link>{' '}
            ·{' '}
            <Link
              to={`/${locale}/info#photos`}
              className="underline underline-offset-2 hover:text-cream"
            >
              {t('footer.credits')}
            </Link>
          </p>
          {/* Freepik's free licence requires this credit (ADR-028). */}
          <p className="mt-1 text-xs text-subtle">{t('footer.photoCredit')}</p>
        </div>
      </footer>
    </div>
  );
}

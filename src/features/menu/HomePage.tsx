import { useDeferredValue, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router';
import { Icon } from '../../components/Icon';
import { MenuGate } from '../../components/MenuGate';
import { SearchBox } from '../../components/SearchBox';
import type { MenuSnapshot } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import type { GroupView } from '../../lib/menu';
import { livePromotions } from '../../lib/promotions';
import { searchProducts } from '../../lib/search';
import { PromoStrip } from '../promotions/PromoStrip';
import { SearchResults } from '../search/SearchResults';
import { MenuIndex } from './MenuIndex';
import { ThemeSwitcher } from '../../components/ThemeSwitcher';
import { BRAND_NAME } from '../../brand';

export function HomePage() {
  return <MenuGate>{(menu, groups) => <Home menu={menu} groups={groups} />}</MenuGate>;
}

function Home({ menu, groups }: { menu: MenuSnapshot; groups: GroupView[] }) {
  const { locale, t, pick } = useI18n();
  const [params, setParams] = useSearchParams();
  const query = params.get('q') ?? '';
  const deferredQuery = useDeferredValue(query);
  const autoFocus = params.get('focus') === 'search';

  useEffect(() => {
    document.title = `${BRAND_NAME} ${pick(menu.branch.branchName)} · ${t('menu.backToMenu')}`;
  }, [menu, pick, t]);

  const results = useMemo(
    () => searchProducts(menu.products, deferredQuery, locale).map((r) => r.product),
    [menu.products, deferredQuery, locale],
  );
  const promos = livePromotions(menu.promotions, menu.branch.id);
  const searching = deferredQuery.trim().length > 0;

  const setQuery = (q: string) => {
    const next = new URLSearchParams(params);
    if (q) next.set('q', q);
    else next.delete('q');
    next.delete('focus');
    setParams(next, { replace: true, preventScrollReset: true });
  };

  return (
    <div className="glow pattern">
      <div className="mx-auto max-w-7xl pt-4">
        <h1 className="sr-only">
          {BRAND_NAME} {pick(menu.branch.branchName)} — {t('menu.backToMenu')}
        </h1>

        {/* Wide screens: greeting and search beside the campaigns, then the menu. */}
        <div
          className={
            searching ? undefined : 'lg:grid lg:grid-cols-2 lg:items-end lg:gap-10 lg:pt-6'
          }
        >
          <div>
            {!searching && (
              <div className="flex items-start justify-between gap-3 px-4 sm:px-6">
                <div className="min-w-0">
                  <p className="tile-name !text-[1.75rem] text-cream lg:!text-6xl">
                    {t('home.greeting')}
                    <span
                      aria-hidden="true"
                      className="ms-1 inline-block size-2 rounded-full bg-brand"
                    />
                  </p>
                  <p className="mt-1 text-sm text-muted">{t('home.greetingSub')}</p>
                </div>
                <ThemeSwitcher />
              </div>
            )}
            <div className="mx-auto mt-3 max-w-2xl px-4 sm:px-6 lg:mx-0 lg:max-w-xl">
              <SearchBox value={query} onChange={setQuery} focusOnMount={autoFocus} />
            </div>
          </div>
          {/* Campaigns and new items first (Ranim, Dec 2026); beside the greeting on wide screens. */}
          {!searching && (
            <PromoStrip promos={promos} fresh={menu.products.filter((p) => p.isNew)} menu={menu} />
          )}
        </div>

        {searching ? (
          <div className="mx-auto max-w-3xl px-4 sm:px-6">
            <SearchResults query={deferredQuery.trim()} results={results} menu={menu} />
          </div>
        ) : (
          <>
            {/* Landing: one square photo card per group; a tap opens the menu there. */}
            <section aria-labelledby="browse-heading" className="mt-7">
              <h2 id="browse-heading" className="sr-only">
                {t('home.browse')}
              </h2>
              <MenuIndex groups={groups} />
            </section>
            <div className="px-4 sm:px-6">
              <Link
                to={`/${locale}/info`}
                className="mt-8 flex min-h-14 items-center justify-between gap-3 border-y border-line text-muted hover:text-cream"
              >
                <span className="flex items-center gap-3">
                  <Icon name="pin" className="size-5 text-brand-text" />
                  {t('home.info')}
                </span>
                <Icon name="chevron" className="size-5 rtl:rotate-180" />
              </Link>
            </div>
          </>
        )}
        {searching && results.length === 0 && (
          <div className="mt-8">
            <MenuIndex groups={groups} />
          </div>
        )}
      </div>
    </div>
  );
}

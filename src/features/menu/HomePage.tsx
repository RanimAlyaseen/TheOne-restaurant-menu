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
import { PromoCard } from '../promotions/PromoCard';
import { SearchResults } from '../search/SearchResults';
import { GroupTiles } from './GroupTiles';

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
    document.title = `TheOne ${pick(menu.branch.branchName)} · ${t('menu.backToMenu')}`;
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
    <div className="mx-auto max-w-6xl px-4 pt-6">
      <h1 className="sr-only">
        TheOne {pick(menu.branch.branchName)} — {t('menu.backToMenu')}
      </h1>

      <div className="mx-auto max-w-2xl">
        <SearchBox value={query} onChange={setQuery} focusOnMount={autoFocus} />
      </div>

      {searching ? (
        <div className="mx-auto max-w-2xl">
          <SearchResults query={deferredQuery.trim()} results={results} menu={menu} />
        </div>
      ) : (
        <>
          {/* Menu first: finding food is the main job; the promotion comes after (UX-REVIEW). */}
          <section aria-labelledby="browse-heading" className="mt-6">
            <h2
              id="browse-heading"
              className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.16em] text-subtle"
            >
              {t('home.browse')}
            </h2>
            <GroupTiles groups={groups} />
          </section>

          {promos.length > 0 && (
            <div className="mt-6 grid gap-3 md:grid-cols-2">
              {promos.map((p) => (
                <PromoCard key={p.id} promo={p} menu={menu} />
              ))}
            </div>
          )}

          <Link
            to={`/${locale}/info`}
            className="mt-6 flex min-h-14 items-center justify-between gap-3 rounded-card border border-line px-4 text-muted hover:text-cream"
          >
            <span className="flex items-center gap-3">
              <Icon name="pin" className="size-5 text-brand-text" />
              {t('home.info')}
            </span>
            <Icon name="chevron" className="size-5 rtl:rotate-180" />
          </Link>
        </>
      )}
      {searching && results.length === 0 && (
        <div className="mt-8">
          <GroupTiles groups={groups} />
        </div>
      )}
    </div>
  );
}

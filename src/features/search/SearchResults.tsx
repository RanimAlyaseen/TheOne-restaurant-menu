import type { MenuSnapshot, Product } from '../../domain/types';
import { findCategory, findGroup } from '../../lib/menu';
import { useI18n } from '../../i18n/context';
import { ProductRow } from '../product/ProductRow';

export function SearchResults({
  query,
  results,
  menu,
}: {
  query: string;
  results: Product[];
  menu: MenuSnapshot;
}) {
  const { t, locale, pick } = useI18n();
  // "Quick Bites · Burgers": tells the guest where the item sits on the menu.
  const contextFor = (p: Product) => {
    const category = findCategory(menu, p.categoryId);
    const group = category && findGroup(menu, category.groupId);
    return [group, category]
      .filter(Boolean)
      .map((x) => pick(x!.name))
      .join(' · ');
  };
  return (
    <section aria-live="polite" aria-atomic="false" className="mt-4">
      {results.length === 0 ? (
        <div
          className="rounded-2xl border border-dashed border-line px-5 py-8 text-center"
          data-testid="search-empty"
        >
          <h2 className="font-display text-xl font-semibold">
            {t('search.empty.title', { query })}
          </h2>
          <p className="mt-1 text-muted">{t('search.empty.body')}</p>
          {locale !== 'tr' && <p className="mt-1 text-sm text-subtle">{t('search.hint')}</p>}
        </div>
      ) : (
        <>
          <h2 className="kicker mt-2 text-muted" data-testid="search-count">
            {t('search.results', { count: results.length, query })}
          </h2>
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)] gap-2.5 md:grid-cols-2 md:gap-3">
            {results.map((p) => (
              <ProductRow key={p.id} product={p} context={contextFor(p)} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

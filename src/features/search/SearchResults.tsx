import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { ProductRow } from '../product/ProductRow';

export function SearchResults({ query, results }: { query: string; results: Product[] }) {
  const { t, locale } = useI18n();
  return (
    <section aria-live="polite" aria-atomic="false" className="mt-4">
      {results.length === 0 ? (
        <div
          className="rounded-card border border-dashed border-line px-5 py-8 text-center"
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
          <h2 className="px-1 text-sm text-muted" data-testid="search-count">
            {t('search.results', { count: results.length, query })}
          </h2>
          <div className="mt-2 divide-y divide-line/60">
            {results.map((p) => (
              <ProductRow key={p.id} product={p} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}

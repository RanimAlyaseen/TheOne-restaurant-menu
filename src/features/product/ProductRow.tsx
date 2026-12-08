import { Link } from 'react-router';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { PriceTag } from '../../components/PriceTag';

/**
 * A scannable menu line: name, original Turkish name (for ordering), short
 * description and price — readable without opening anything. The whole card
 * is a link to the detail view.
 */
export function ProductRow({ product, promoLabel }: { product: Product; promoLabel?: string }) {
  const { locale, pick } = useI18n();
  const name = pick(product.name);
  const description = product.description ? pick(product.description) : null;
  const showOriginal = locale !== 'tr' && product.name.tr !== name;

  return (
    <article className="group relative flex gap-4 rounded-card border border-transparent px-4 py-4 transition-colors hover:border-line hover:bg-surface focus-within:border-line focus-within:bg-surface">
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        <h3 className="font-display text-lg leading-snug font-semibold text-cream">
          <Link
            to={`/${locale}/item/${product.id}`}
            className="outline-none after:absolute after:inset-0 after:rounded-card after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-amber"
          >
            {name}
          </Link>
        </h3>
        {showOriginal && (
          <p className="mt-0.5 text-sm text-subtle" lang="tr">
            <bdi>{product.name.tr}</bdi>
          </p>
        )}
        {description && (
          <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{description}</p>
        )}
        {promoLabel && (
          <p className="mt-2 inline-flex rounded-full bg-brand px-2.5 py-0.5 text-xs font-semibold text-white">
            {promoLabel}
          </p>
        )}
      </div>
      <div className="shrink-0 pt-0.5 text-end">
        <PriceTag price={product.price} />
      </div>
    </article>
  );
}

import { Link } from 'react-router';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { PriceTag } from '../../components/PriceTag';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';

/**
 * A scannable menu line like a printed card: name ····· price on one line,
 * then the original Turkish name (for ordering) and a short description, with
 * the dish photo beside it. The whole row is a link to the detail view.
 */
export function ProductRow({
  product,
  promoLabel,
  context,
}: {
  product: Product;
  promoLabel?: string;
  /** Where the item sits on the menu, shown in search results. */
  context?: string;
}) {
  const { locale, pick } = useI18n();
  const name = pick(product.name);
  const description = product.description ? pick(product.description) : null;
  const showOriginal = locale !== 'tr' && product.name.tr !== name;
  const photo = isDisplayable(product.image, 'product') ? product.image : null;

  return (
    <article className="group relative flex gap-3.5 border-b border-line py-4 transition-colors hover:bg-surface/60 focus-within:bg-surface/60 sm:gap-4">
      <div className="min-w-0 flex-1 [overflow-wrap:anywhere]">
        {context && <p className="kicker mb-1 !text-[0.625rem] text-brand-text">{context}</p>}
        <div className="flex items-baseline gap-2">
          <h3 className="min-w-0 text-[1.0625rem] leading-snug font-semibold text-cream">
            <Link
              to={`/${locale}/item/${product.id}`}
              className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-amber"
            >
              {name}
            </Link>
          </h3>
          <span
            aria-hidden="true"
            className="min-w-4 flex-1 translate-y-[-0.3em] border-b border-dotted border-subtle/70"
          />
          <PriceTag price={product.price} />
        </div>
        {showOriginal && (
          <p className="mt-0.5 text-xs text-subtle" lang="tr">
            <bdi>{product.name.tr}</bdi>
          </p>
        )}
        {description && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">{description}</p>
        )}
        {promoLabel && (
          <p className="kicker mt-2 inline-flex bg-brand px-2 py-0.5 !text-[0.625rem] text-white">
            {promoLabel}
          </p>
        )}
      </div>
      {photo && (
        <MenuPhoto
          image={photo}
          sizes="(min-width: 640px) 112px, 88px"
          label="tag"
          className="aspect-square w-22 shrink-0 self-start sm:w-28"
        />
      )}
    </article>
  );
}

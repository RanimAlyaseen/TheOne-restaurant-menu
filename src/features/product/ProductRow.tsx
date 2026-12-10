import { Link } from 'react-router';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { PriceTag } from '../../components/PriceTag';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
import { UnavailableBadge } from '../../components/UnavailableBadge';

/**
 * A compact menu line: name, original Turkish name (for ordering), a short
 * description and the price, with the dish photo at the end (right in TR/EN,
 * left in Arabic; Ranim, 10 Dec 2026). The whole row is a link to the detail view.
 */
export function ProductRow({
  product,
  promoLabel,
  context,
  hideMissingPrice = false,
  eagerPhoto = false,
}: {
  product: Product;
  promoLabel?: string;
  /** Where the item sits on the menu, shown in search results. */
  context?: string;
  /** The section note already says to ask staff, so don't repeat it on every row. */
  hideMissingPrice?: boolean;
  /** For the first rows on screen (the page's largest paint). */
  eagerPhoto?: boolean;
}) {
  const { locale, pick } = useI18n();
  const name = pick(product.name);
  const description = product.description ? pick(product.description) : null;
  const showOriginal = locale !== 'tr' && product.name.tr !== name;
  const photo = isDisplayable(product.image, 'product') ? product.image : null;
  const unavailable = product.availability === 'unavailable';

  return (
    <article
      // Dim the contents, not the card: the card's rise-in animation sets its opacity.
      className={`dish-card press reveal group relative flex flex-wrap gap-3 ${photo ? 'min-h-32' : ''} ${unavailable ? '[&>*]:opacity-60' : ''} rounded-2xl border border-line bg-surface p-3 hover:border-muted/60 focus-within:border-muted/60 sm:gap-4`}
    >
      {/* min-w: with very large text the photo moves above instead of squeezing the price. */}
      <div className="flex min-w-[9rem] flex-1 flex-col [overflow-wrap:break-word]">
        {context && <p className="kicker mb-1 !text-[0.625rem] text-brand-text">{context}</p>}
        <h3 className="text-base leading-snug font-bold text-cream">
          <Link
            to={`/${locale}/item/${product.id}`}
            className="outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-amber"
          >
            {name}
          </Link>
        </h3>
        {showOriginal && (
          <p className="mt-0.5 text-xs text-subtle" lang="tr">
            <bdi>{product.name.tr}</bdi>
          </p>
        )}
        {description && (
          <p className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-muted">
            {description}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2.5 empty:hidden">
          {!(hideMissingPrice && product.price === null) && (
            <PriceTag price={product.price} offer={product.offerPrice} />
          )}
          {unavailable && <UnavailableBadge />}
          {promoLabel && (
            <span className="kicker inline-flex bg-brand px-2 py-0.5 !text-[0.625rem] text-white">
              {promoLabel}
            </span>
          )}
        </div>
      </div>
      {photo && (
        <MenuPhoto
          image={photo}
          eager={eagerPhoto}
          sizes="(min-width: 640px) 128px, 104px"
          label="tag"
          className="aspect-square w-26 shrink-0 self-start rounded-xl sm:w-32"
        />
      )}
    </article>
  );
}

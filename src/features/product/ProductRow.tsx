import { useId, useState } from 'react';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { PriceTag } from '../../components/PriceTag';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
import { UnavailableBadge } from '../../components/UnavailableBadge';

/**
 * A compact menu line: name, original Turkish name (for ordering), a short
 * description and the price, with the dish photo at the end (right in TR/EN,
 * left in Arabic; Ranim, 10 Dec 2026). Tapping the row opens it in place
 * (bigger photo, full description) instead of going to another page
 * (Ranim, 10 Dec 2026, ADR-027); tapping again closes it.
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
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article
      // Dim the contents, not the card: the card's rise-in animation sets its opacity.
      data-open={open || undefined}
      className={`dish-card press reveal group relative flex flex-wrap gap-3 ${photo && !open ? 'min-h-32' : ''} ${unavailable ? '[&>*]:opacity-60' : ''} rounded-2xl border border-line bg-surface p-3 hover:border-muted/60 focus-within:border-muted/60 sm:gap-4`}
    >
      {/* min-w: with very large text the photo moves above instead of squeezing the price. */}
      <div className="flex min-w-[9rem] flex-1 flex-col [overflow-wrap:break-word]">
        {context && <p className="kicker mb-1 !text-[0.625rem] text-brand-text">{context}</p>}
        <h3 className="text-base leading-snug font-bold text-cream">
          <button
            type="button"
            aria-expanded={open}
            aria-controls={description ? panelId : undefined}
            onClick={() => setOpen((v) => !v)}
            className="text-start outline-none after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-3 focus-visible:after:outline-amber"
          >
            {name}
          </button>
        </h3>
        {showOriginal && (
          <p className="mt-0.5 text-xs text-subtle" lang="tr">
            <bdi>{product.name.tr}</bdi>
          </p>
        )}
        {description && (
          <p
            id={panelId}
            className={`mt-1 leading-snug text-muted ${open ? 'text-[0.9375rem]' : 'line-clamp-2 text-[0.8125rem]'}`}
          >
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
      {photo &&
        (open ? (
          // Opened: the photo goes full width above the text.
          <MenuPhoto
            image={photo}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="order-first aspect-[4/3] w-full rounded-xl"
          />
        ) : (
          <MenuPhoto
            image={photo}
            eager={eagerPhoto}
            sizes="(min-width: 640px) 128px, 104px"
            label="tag"
            className="aspect-square w-26 shrink-0 self-start rounded-xl sm:w-32"
          />
        ))}
    </article>
  );
}

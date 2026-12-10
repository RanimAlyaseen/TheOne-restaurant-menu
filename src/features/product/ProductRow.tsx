import { useEffect, useId, useRef, useState } from 'react';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { PriceTag } from '../../components/PriceTag';
import { MenuPhoto } from '../../components/MenuPhoto';
import { isDisplayable } from '../../lib/images';
import { UnavailableBadge } from '../../components/UnavailableBadge';
import { Icon } from '../../components/Icon';

/**
 * A compact menu line: name, original Turkish name (for ordering), a short
 * description and the price, with the dish photo at the end (right in TR/EN,
 * left in Arabic; Ranim, 10 Dec 2026). Tapping the row pops the dish up over
 * the blurred menu (bigger photo, full description) instead of going to
 * another page (Ranim, 10 Dec 2026, ADR-027). The URL never changes.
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
  const { locale, pick, t } = useI18n();
  const name = pick(product.name);
  const description = product.description ? pick(product.description) : null;
  const showOriginal = locale !== 'tr' && product.name.tr !== name;
  const photo = isDisplayable(product.image, 'product') ? product.image : null;
  const unavailable = product.availability === 'unavailable';
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    if (!dialog.open) dialog.showModal();
    // A tap on the blurred area outside the card closes it (Esc does the same).
    const onBackdrop = (e: MouseEvent) => {
      if (e.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', onBackdrop);
    return () => dialog.removeEventListener('click', onBackdrop);
  }, [open]);

  const priceRow = (
    <>
      {!(hideMissingPrice && product.price === null) && (
        <PriceTag price={product.price} offer={product.offerPrice} />
      )}
      {unavailable && <UnavailableBadge />}
      {promoLabel && (
        <span className="kicker inline-flex bg-brand px-2 py-0.5 !text-[0.625rem] text-white">
          {promoLabel}
        </span>
      )}
    </>
  );

  return (
    <article
      // Dim the contents, not the card: the card's rise-in animation sets its opacity.
      className={`dish-card press reveal group relative flex flex-wrap gap-3 ${photo ? 'min-h-32' : ''} ${unavailable ? '[&>*:not(dialog)]:opacity-60' : ''} rounded-2xl border border-line bg-surface p-3 hover:border-muted/60 focus-within:border-muted/60 sm:gap-4`}
    >
      {/* min-w: with very large text the photo moves above instead of squeezing the price. */}
      <div className="flex min-w-[9rem] flex-1 flex-col [overflow-wrap:break-word]">
        {context && <p className="kicker mb-1 !text-[0.625rem] text-brand-text">{context}</p>}
        <h3 className="text-base leading-snug font-bold text-cream">
          <button
            type="button"
            aria-haspopup="dialog"
            onClick={() => setOpen(true)}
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
          <p className="mt-1 line-clamp-2 text-[0.8125rem] leading-snug text-muted">
            {description}
          </p>
        )}
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-2.5 empty:hidden">
          {priceRow}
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
      {/* The popup: rises up over the blurred menu; closes with ×, Esc or a tap outside. */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        className="dish-sheet"
      >
        {open && (
          <div className="sheet-inner [overflow-wrap:break-word]">
            <span className="sheet-handle" aria-hidden="true" />
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={t('dish.close')}
              className="sheet-close grid size-11 place-items-center rounded-full bg-surface/90 text-cream shadow-md hover:text-brand-text"
            >
              <Icon name="close" className="size-5" />
            </button>
            {photo && (
              <MenuPhoto
                image={photo}
                eager
                sizes="(min-width: 640px) 32rem, 100vw"
                className="sheet-photo"
              />
            )}
            <div className="sheet-body">
              <h2 id={titleId} className="text-xl leading-snug font-bold text-cream">
                {name}
              </h2>
              {showOriginal && (
                <p className="mt-0.5 text-sm text-subtle" lang="tr">
                  <bdi>{product.name.tr}</bdi>
                </p>
              )}
              {description && (
                <p className="sheet-desc mt-2 text-base leading-relaxed text-muted">
                  {description}
                </p>
              )}
              <div className="sheet-price mt-3 flex flex-wrap items-center gap-2 text-lg empty:hidden">
                {priceRow}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </article>
  );
}

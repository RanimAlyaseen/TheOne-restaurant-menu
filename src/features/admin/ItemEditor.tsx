import { useId, useState } from 'react';
import type { ItemEdit } from '../../domain/edits';
import type { Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { isDisplayable } from '../../lib/images';
import { formatPrice } from '../../lib/price';
import { parseLira } from './adminEdits';

export const fieldClass =
  'min-h-11 w-full rounded-lg border border-line bg-ink px-3 text-base text-cream placeholder:text-subtle focus:border-cream';
export const buttonClass =
  'min-h-11 rounded-lg px-4 text-sm font-semibold disabled:opacity-50 bg-cream text-ink hover:opacity-90';
export const quietButtonClass =
  'min-h-11 rounded-lg border border-line px-4 text-sm font-semibold text-cream hover:border-muted';

/**
 * One menu item in the admin panel: price, "available now", discount and
 * delete. Every control saves straight away; price fields save on "Save".
 */
export function ItemEditor({
  product,
  edit,
  isAdded,
  onChange,
  onEditDetails,
}: {
  /** The item as printed (or as added), before this item's edit. */
  product: Product;
  edit: ItemEdit;
  isAdded: boolean;
  onChange: (change: (current: ItemEdit) => ItemEdit) => Promise<boolean>;
  onEditDetails?: () => void;
}) {
  const { locale, pick, t } = useI18n();
  const ids = useId();
  const printed = product.price?.amount;
  const current = edit.price ?? printed;
  const [price, setPrice] = useState(current ? String(current) : '');
  const [discount, setDiscount] = useState(edit.discount ? String(edit.discount.price) : '');
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const run = async (change: (c: ItemEdit) => ItemEdit, message = t('admin.saved')) => {
    setError(null);
    const ok = await onChange(change);
    setSaved(ok ? message : null);
    if (!ok) setError(t('admin.saveFailed'));
  };

  const savePrice = () => {
    const n = parseLira(price);
    if (n === null) return setError(t('admin.priceInvalid'));
    void run((c) => ({ ...c, price: n === printed && !isAdded ? undefined : n }));
  };

  const saveDiscount = (active: boolean) => {
    const n = parseLira(discount);
    if (n === null) return setError(t('admin.priceInvalid'));
    if (current === undefined || n >= current) return setError(t('admin.discountInvalid'));
    void run(
      (c) => ({ ...c, discount: { price: n, active } }),
      active ? t('admin.saved') : t('admin.discountHidden'),
    );
  };

  const photo = isDisplayable(product.image, 'product') ? product.image : null;
  const name = pick(product.name);

  return (
    <li className="rounded-2xl border border-line bg-surface p-4" data-testid="admin-item">
      <div className="flex items-start gap-3">
        {photo && (
          <img
            src={photo.src}
            alt=""
            width={photo.width}
            height={photo.height}
            loading="lazy"
            className="size-16 shrink-0 rounded-lg object-cover"
          />
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-cream">{name}</h3>
          <p className="mt-0.5 text-xs text-subtle">
            {isAdded
              ? t('admin.added')
              : printed !== undefined
                ? t('admin.printedPrice', { price: formatPrice({ amount: printed }, locale) })
                : t('admin.noPrice')}
          </p>
        </div>
        {isAdded && onEditDetails && (
          <button type="button" className={quietButtonClass} onClick={onEditDetails}>
            {t('admin.edit')}
          </button>
        )}
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor={`${ids}-price`} className="text-sm text-muted">
            {t('admin.price')}
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id={`${ids}-price`}
              inputMode="numeric"
              autoComplete="off"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              className={fieldClass}
            />
            <button type="button" className={buttonClass} onClick={savePrice}>
              {t('admin.save')}
            </button>
          </div>
        </div>

        <div>
          <label htmlFor={`${ids}-discount`} className="text-sm text-muted">
            {t('admin.discountPrice')}
          </label>
          <div className="mt-1 flex gap-2">
            <input
              id={`${ids}-discount`}
              inputMode="numeric"
              autoComplete="off"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
              className={fieldClass}
            />
            <button
              type="button"
              className={quietButtonClass}
              onClick={() => saveDiscount(edit.discount?.active ?? false)}
            >
              {t('admin.save')}
            </button>
          </div>
          {edit.discount && (
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <label className="flex min-h-11 items-center gap-2 text-sm text-cream">
                <input
                  type="checkbox"
                  className="size-5 accent-[var(--color-brand)]"
                  checked={edit.discount.active}
                  onChange={(e) => saveDiscount(e.target.checked)}
                />
                {t('admin.discountOn')}
              </label>
              <button
                type="button"
                className="min-h-11 text-sm text-muted underline underline-offset-2 hover:text-cream"
                onClick={() => {
                  setDiscount('');
                  void run((c) => ({ ...c, discount: undefined }));
                }}
              >
                {t('admin.discountRemove')}
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-3">
        <label className="flex min-h-11 items-center gap-2 text-sm text-cream">
          <input
            type="checkbox"
            className="size-5 accent-[var(--color-brand)]"
            checked={!edit.unavailable}
            onChange={(e) => void run((c) => ({ ...c, unavailable: !e.target.checked }))}
          />
          {t('admin.available')}
        </label>
        {confirmDelete ? (
          <div className="flex flex-wrap items-center gap-2" role="group">
            <span className="text-sm text-cream">{t('admin.deleteConfirm', { name })}</span>
            <button
              type="button"
              className="min-h-11 rounded-lg bg-brand px-4 text-sm font-semibold text-white hover:bg-brand-strong"
              onClick={() => void onChange((c) => ({ ...c, deleted: true }))}
            >
              {t('admin.deleteYes')}
            </button>
            <button
              type="button"
              className={quietButtonClass}
              onClick={() => setConfirmDelete(false)}
            >
              {t('admin.cancel')}
            </button>
          </div>
        ) : (
          <button
            type="button"
            className="min-h-11 px-2 text-sm font-semibold text-brand-text hover:underline"
            onClick={() => setConfirmDelete(true)}
          >
            {t('admin.delete')}
          </button>
        )}
      </div>

      <p role="status" className="mt-2 text-sm empty:hidden">
        {error ? <span className="text-brand-text">{error}</span> : saved}
      </p>
    </li>
  );
}

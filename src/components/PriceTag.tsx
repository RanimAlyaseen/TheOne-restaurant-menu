import type { Price } from '../domain/types';
import { useI18n } from '../i18n/context';
import { formatPrice, isValidPrice } from '../lib/price';

/**
 * Shows a price, or a clear "ask staff" state when no valid price exists.
 * Low-confidence readings carry an amber marker with an accessible explanation.
 */
export function PriceTag({ price, size = 'md' }: { price: Price | null; size?: 'md' | 'lg' }) {
  const { locale, t } = useI18n();
  if (!isValidPrice(price)) {
    return <span className="shrink-0 text-sm text-muted">{t('product.priceUnavailable')}</span>;
  }
  const unclear = price.confidence === 'low';
  return (
    <span
      className={`price inline-flex shrink-0 items-center gap-1 font-latin font-bold ${
        size === 'lg'
          ? 'bg-brand px-3 py-1.5 text-3xl text-white'
          : 'text-[1.0625rem] text-brand-text'
      }`}
      data-testid="price"
    >
      {formatPrice(price, locale)}
      {unclear && (
        <span
          className={size === 'lg' ? 'text-white' : 'text-amber'}
          title={t('product.priceUnclear')}
        >
          <span aria-hidden="true">*</span>
          <span className="sr-only">({t('product.priceUnclear')})</span>
        </span>
      )}
    </span>
  );
}

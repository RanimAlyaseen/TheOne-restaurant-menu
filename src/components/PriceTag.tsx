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
    return <span className="text-sm text-muted">{t('product.priceUnavailable')}</span>;
  }
  const unclear = price.confidence === 'low';
  return (
    <span
      className={`price inline-flex items-center gap-1 font-display font-bold text-cream ${size === 'lg' ? 'text-3xl' : 'text-lg'}`}
      data-testid="price"
    >
      {formatPrice(price, locale)}
      {unclear && (
        <span className="text-amber" title={t('product.priceUnclear')}>
          <span aria-hidden="true">*</span>
          <span className="sr-only">({t('product.priceUnclear')})</span>
        </span>
      )}
    </span>
  );
}

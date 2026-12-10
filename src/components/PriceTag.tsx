import type { Price } from '../domain/types';
import { useI18n } from '../i18n/context';
import { formatPrice, isValidPrice } from '../lib/price';

/**
 * Shows a price, or a clear "ask staff" state when no valid price exists.
 * Low-confidence readings carry an amber marker with an accessible explanation.
 */
export function PriceTag({
  price,
  offer,
  size = 'md',
}: {
  price: Price | null;
  /** Discounted price switched on in the admin panel: the normal price is shown crossed out. */
  offer?: number;
  size?: 'md' | 'lg';
}) {
  const { locale, t } = useI18n();
  if (!isValidPrice(price)) {
    return <span className="shrink-0 text-sm text-muted">{t('product.priceUnavailable')}</span>;
  }
  const unclear = price.confidence === 'low';
  const tag = (
    <span
      className={`price ticket shrink-0 gap-1 font-latin tabular-nums ${
        size === 'lg' ? 'text-2xl' : 'text-[0.9375rem]'
      } ${offer !== undefined ? 'font-semibold !text-brand-text' : ''}`}
      data-testid="price"
    >
      {formatPrice(offer !== undefined ? { amount: offer } : price, locale)}
      {unclear && (
        <span className="text-amber" title={t('product.priceUnclear')}>
          <span aria-hidden="true">*</span>
          <span className="sr-only">({t('product.priceUnclear')})</span>
        </span>
      )}
    </span>
  );
  if (offer === undefined) return tag;
  return (
    <span className="inline-flex shrink-0 items-center gap-2" data-testid="offer">
      <span className="sr-only">{t('price.was')}</span>
      <s
        className={`font-latin text-subtle tabular-nums ${size === 'lg' ? 'text-xl' : 'text-sm'}`}
        data-testid="old-price"
      >
        {formatPrice(price, locale)}
      </s>
      <span className="sr-only">{t('price.now')}</span>
      {tag}
    </span>
  );
}

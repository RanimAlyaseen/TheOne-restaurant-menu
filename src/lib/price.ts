import type { Locale, Price } from '../domain/types';

const LOCALE_TAGS: Record<Locale, string> = {
  tr: 'tr-TR',
  en: 'en-GB',
  // Latin digits keep prices identical to the printed menu and the bill.
  ar: 'ar-u-nu-latn',
};

/** Formats a whole-lira price, e.g. "₺450" (tr), "₺450" (en), "450 ₺" (ar). */
export function formatPrice(price: Pick<Price, 'amount'>, locale: Locale): string {
  if (!Number.isFinite(price.amount) || price.amount < 0) {
    throw new RangeError(`Invalid price amount: ${price.amount}`);
  }
  return new Intl.NumberFormat(LOCALE_TAGS[locale], {
    style: 'currency',
    currency: 'TRY',
    currencyDisplay: 'narrowSymbol',
    maximumFractionDigits: 0,
  }).format(price.amount);
}

export function isValidPrice(price: Price | null): price is Price {
  return price !== null && Number.isInteger(price.amount) && price.amount > 0;
}

import type { Locale, Product } from '../domain/types';

/**
 * Normalise text for forgiving search:
 * - Turkish-aware lower-casing (İ→i, I→ı) then folding ı→i
 * - strips diacritics (ş→s, ğ→g, ç→c, ö→o, ü→u, é→e)
 * - strips Arabic diacritics (tashkeel) and tatweel, unifies alef/ya/ta-marbuta forms
 * - collapses punctuation and whitespace
 * So "kofte", "KÖFTE" and "köfte" all match, and "menemen" matches "Menemen".
 */
export function normalizeForSearch(input: string): string {
  return (
    input
      .toLocaleLowerCase('tr')
      .replace(/ı/g, 'i')
      .replace(/[آأإ]/g, 'ا') // آ أ إ → ا
      .replace(/ى/g, 'ي') // ى → ي
      .replace(/ة/g, 'ه') // ة → ه
      .replace(/ـ/g, '') // tatweel
      // NFD splits ş → s + ◌̧ (and similar); dropping every combining mark also removes Arabic tashkeel.
      .normalize('NFD')
      .replace(/\p{M}/gu, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim()
  );
}

export interface SearchResult {
  product: Product;
  score: number;
}

/**
 * Searches the active locale first and the Turkish original second, so a
 * visitor can also type the Turkish name they see on a waiter's notepad.
 * Every query term must appear (AND search, partial matches allowed).
 */
export function searchProducts(products: Product[], query: string, locale: Locale): SearchResult[] {
  const terms = normalizeForSearch(query).split(' ').filter(Boolean);
  if (terms.length === 0) return [];

  const results: SearchResult[] = [];
  for (const product of products) {
    const name = normalizeForSearch(product.name[locale]);
    const original = normalizeForSearch(product.name.tr);
    const desc = normalizeForSearch(product.description?.[locale] ?? '');
    const haystack = `${name} ${original} ${desc}`;
    if (!terms.every((t) => haystack.includes(t))) continue;

    let score = 0;
    for (const t of terms) {
      if (name.startsWith(t) || original.startsWith(t)) score += 3;
      else if (name.includes(t) || original.includes(t)) score += 2;
      else score += 1;
    }
    results.push({ product, score });
  }
  return results.sort((a, b) => b.score - a.score);
}

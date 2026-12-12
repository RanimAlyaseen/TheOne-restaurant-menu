import { describe, expect, it } from 'vitest';
import { menuSnapshot } from '../data/menu';
import { normalizeForSearch, searchProducts } from './search';

const ids = (q: string, locale: 'tr' | 'en' | 'ar' = 'tr') =>
  searchProducts(menuSnapshot.products, q, locale).map((r) => r.product.id);

describe('normalizeForSearch', () => {
  it('folds Turkish characters and case', () => {
    expect(normalizeForSearch('KÖFTE')).toBe('kofte');
    expect(normalizeForSearch('Izgara')).toBe('izgara');
    expect(normalizeForSearch('ızgara')).toBe('izgara');
    expect(normalizeForSearch('İSKENDER')).toBe('iskender');
    expect(normalizeForSearch('Şöleni Çay Ğ')).toBe('soleni cay g');
  });
  it('strips punctuation and collapses whitespace', () => {
    expect(normalizeForSearch("  Chef's   Pick!!  ")).toBe('chef s pick');
  });
  it('normalises Arabic variants and diacritics', () => {
    expect(normalizeForSearch('أُومليت')).toBe(normalizeForSearch('اومليت'));
    expect(normalizeForSearch('مشكّلة')).toBe(normalizeForSearch('مشكله'));
  });
  it('handles special characters without throwing', () => {
    expect(normalizeForSearch('<script>()[]*+?')).toBe('script');
  });
});

describe('searchProducts', () => {
  it('finds menemen with partial, ascii-only input', () => {
    expect(ids('menem')).toEqual(
      expect.arrayContaining(['sade-menemen', 'sucuklu-menemen', 'kavurmali-menemen']),
    );
  });
  it('matches Turkish names without special characters', () => {
    expect(ids('kofte')).toEqual(
      expect.arrayContaining(['izgara-kofte', 'kasarli-kofte', 'kofte-panini']),
    );
  });
  it('searches the selected language', () => {
    expect(ids('waffle', 'en')).toContain('waffle');
    expect(ids('cold sandwich', 'en')).toContain('soguk-sandwich');
    expect(ids('بيتزا', 'ar').length).toBe(0); // category word, not in product names
    expect(ids('منمن', 'ar')).toContain('sade-menemen');
  });
  it('also matches the Turkish original while browsing in another language', () => {
    expect(ids('kunefe', 'en')).toContain('kunefe');
    expect(ids('mercimek', 'ar')).toEqual([]); // Turkish description is not searched in AR
    expect(ids('Izgara Köfte', 'ar')).toContain('izgara-kofte');
  });
  it('ranks name matches above description matches', () => {
    const res = searchProducts(menuSnapshot.products, 'brownie', 'en');
    expect(res[0]?.product.id).toMatch(/brownie/);
  });
  it('returns nothing for empty or whitespace queries', () => {
    expect(ids('')).toEqual([]);
    expect(ids('   ')).toEqual([]);
  });
  it('returns an empty list for unknown terms', () => {
    expect(ids('xyzabc')).toEqual([]);
  });
});

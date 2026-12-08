import { describe, expect, it } from 'vitest';
import type { Price } from '../domain/types';
import { formatPrice, isValidPrice } from './price';

const price = (amount: number): Price => ({
  amount,
  currency: 'TRY',
  origin: 'printed',
  confidence: 'high',
  verification: 'transcribed',
});

describe('formatPrice', () => {
  it('formats whole lira with the lira sign in every locale', () => {
    for (const l of ['tr', 'en', 'ar'] as const) {
      const out = formatPrice(price(450), l);
      expect(out).toContain('₺');
      expect(out).toContain('450');
    }
  });
  it('uses Latin digits in Arabic so prices match the bill', () => {
    expect(formatPrice(price(1250), 'ar')).toMatch(/1,250|1٬250|1250/);
    expect(formatPrice(price(1250), 'ar')).not.toMatch(/[٠-٩]/);
  });
  it('groups thousands in Turkish style', () => {
    expect(formatPrice(price(1700), 'tr')).toMatch(/1\.700/);
  });
  it('rejects invalid amounts', () => {
    expect(() => formatPrice({ amount: -1 }, 'tr')).toThrow(RangeError);
    expect(() => formatPrice({ amount: Number.NaN }, 'tr')).toThrow(RangeError);
  });
});

describe('isValidPrice', () => {
  it('accepts positive integers only', () => {
    expect(isValidPrice(price(50))).toBe(true);
    expect(isValidPrice(null)).toBe(false);
    expect(isValidPrice(price(0))).toBe(false);
    expect(isValidPrice(price(12.5))).toBe(false);
  });
});

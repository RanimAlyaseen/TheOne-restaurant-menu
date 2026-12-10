import { describe, expect, it } from 'vitest';
import { messages } from './messages';
import { interpolate } from './I18nProvider';

describe('UI translations', () => {
  const keys = Object.keys(messages.tr).sort();
  for (const locale of ['en', 'ar'] as const) {
    it(`${locale} has exactly the Turkish keys, all non-empty`, () => {
      expect(Object.keys(messages[locale]).sort()).toEqual(keys);
      for (const k of keys)
        expect(messages[locale][k as keyof typeof messages.tr].trim()).not.toBe('');
    });
    it(`${locale} keeps the same {placeholders}`, () => {
      for (const k of keys) {
        const ph = (s: string) => (s.match(/\{\w+\}/g) ?? []).sort();
        expect(ph(messages[locale][k as keyof typeof messages.tr]), k).toEqual(
          ph(messages.tr[k as keyof typeof messages.tr]),
        );
      }
    });
  }
  it('interpolates variables and leaves unknown ones visible', () => {
    expect(interpolate('{count} items', { count: 3 })).toBe('3 items');
    expect(interpolate('{missing}', {})).toBe('{missing}');
  });
});

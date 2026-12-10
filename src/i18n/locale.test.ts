import { describe, expect, it } from 'vitest';
import { isLocale, readStoredLocale, storeLocale, switchLocaleInPath, STORAGE_KEY } from './locale';

describe('locale helpers', () => {
  it('validates locales', () => {
    expect(isLocale('tr')).toBe(true);
    expect(isLocale('ar')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
  it('persists and reads the preference', () => {
    storeLocale('ar');
    expect(window.localStorage.getItem(STORAGE_KEY)).toBe('ar');
    expect(readStoredLocale()).toBe('ar');
  });
  it('ignores tampered stored values', () => {
    window.localStorage.setItem(STORAGE_KEY, 'xx');
    expect(readStoredLocale()).toBeNull();
  });
  it('fails soft when storage throws (private mode)', () => {
    const broken = {
      getItem: () => {
        throw new Error('denied');
      },
      setItem: () => {
        throw new Error('denied');
      },
    };
    expect(readStoredLocale(broken)).toBeNull();
    expect(() => storeLocale('en', broken)).not.toThrow();
  });
  it('switches language while keeping the current page', () => {
    expect(switchLocaleInPath('/tr/menu/drinks', 'ar')).toBe('/ar/menu/drinks');
    expect(switchLocaleInPath('/en/item/waffle', 'tr')).toBe('/tr/item/waffle');
    expect(switchLocaleInPath('/en', 'ar')).toBe('/ar');
    expect(switchLocaleInPath('/', 'en')).toBe('/en');
  });
});

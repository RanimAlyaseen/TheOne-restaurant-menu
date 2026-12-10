import { LOCALES, type Locale } from '../domain/types';

export const STORAGE_KEY = 'bm.locale';

export const LOCALE_META: Record<
  Locale,
  { nativeName: string; dir: 'ltr' | 'rtl'; htmlLang: string }
> = {
  tr: { nativeName: 'Türkçe', dir: 'ltr', htmlLang: 'tr' },
  en: { nativeName: 'English', dir: 'ltr', htmlLang: 'en' },
  ar: { nativeName: 'العربية', dir: 'rtl', htmlLang: 'ar' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Reads the saved language. Storage can be unavailable (private mode), so fail soft. */
export function readStoredLocale(
  storage: Pick<Storage, 'getItem'> | undefined = safeStorage(),
): Locale | null {
  try {
    const v = storage?.getItem(STORAGE_KEY);
    return isLocale(v) ? v : null;
  } catch {
    return null;
  }
}

export function storeLocale(
  locale: Locale,
  storage: Pick<Storage, 'setItem'> | undefined = safeStorage(),
): void {
  try {
    storage?.setItem(STORAGE_KEY, locale);
  } catch {
    /* Preference simply won't persist; the URL still carries the language. */
  }
}

function safeStorage(): Storage | undefined {
  try {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  } catch {
    return undefined;
  }
}

/** Replaces the leading locale segment of a path, keeping the rest (stays on the same page). */
export function switchLocaleInPath(pathname: string, next: Locale): string {
  const parts = pathname.split('/');
  if (isLocale(parts[1])) {
    parts[1] = next;
    return parts.join('/') || `/${next}`;
  }
  return `/${next}`;
}

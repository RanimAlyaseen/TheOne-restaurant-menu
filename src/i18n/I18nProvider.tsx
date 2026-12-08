import { useEffect, useMemo, type ReactNode } from 'react';
import type { Locale, LocalizedText } from '../domain/types';
import { LOCALE_META } from './locale';
import { I18nContext, type I18nValue } from './context';
import { messages } from './messages';
import type { MessageKey } from './messages/tr';

export function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    const meta = LOCALE_META[locale];
    document.documentElement.lang = meta.htmlLang;
    document.documentElement.dir = meta.dir;
  }, [locale]);

  const value = useMemo<I18nValue>(() => {
    const dict = messages[locale];
    return {
      locale,
      dir: LOCALE_META[locale].dir,
      t: (key: MessageKey, vars) => interpolate(dict[key] ?? messages.tr[key] ?? key, vars),
      // Falls back to Turkish (the source language) if a translation is ever empty.
      pick: (text: LocalizedText) => text[locale] || text.tr,
    };
  }, [locale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

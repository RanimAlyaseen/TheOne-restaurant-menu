import { createContext, useContext } from 'react';
import type { Locale, LocalizedText } from '../domain/types';
import type { MessageKey } from './messages/tr';

export interface I18nValue {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  t: (key: MessageKey, vars?: Record<string, string | number>) => string;
  pick: (text: LocalizedText) => string;
}

export const I18nContext = createContext<I18nValue | null>(null);

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}

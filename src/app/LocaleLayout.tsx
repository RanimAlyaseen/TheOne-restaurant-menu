import { useEffect } from 'react';
import { Outlet, useParams } from 'react-router';
import { DEFAULT_LOCALE } from '../domain/types';
import { I18nProvider } from '../i18n/I18nProvider';
import { isLocale, storeLocale } from '../i18n/locale';
import { AppShell } from '../components/AppShell';
import { NotFoundPage } from '../features/menu/NotFoundPage';

/** Validates the `:lang` segment, remembers it, and provides translations below. */
export function LocaleLayout() {
  const { lang } = useParams();
  const valid = isLocale(lang);

  useEffect(() => {
    if (valid) storeLocale(lang);
  }, [valid, lang]);

  if (!valid) {
    return (
      <I18nProvider locale={DEFAULT_LOCALE}>
        <NotFoundPage standalone />
      </I18nProvider>
    );
  }

  return (
    <I18nProvider locale={lang}>
      <AppShell>
        <Outlet />
      </AppShell>
    </I18nProvider>
  );
}

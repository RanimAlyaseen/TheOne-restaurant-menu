import { Link, useLocation } from 'react-router';
import { LOCALES } from '../domain/types';
import { useI18n } from '../i18n/context';
import { LOCALE_META, switchLocaleInPath } from '../i18n/locale';

const SHORT: Record<(typeof LOCALES)[number], string> = { tr: 'TR', en: 'EN', ar: 'ع' };

/**
 * Always-visible segmented control: one tap to switch, no dropdown to discover.
 * Keeps the current page, query and section anchor so customers don't lose their place.
 */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();

  return (
    <nav aria-label={t('language.change')}>
      <ul className="flex rounded-full border border-line bg-surface p-0.5">
        {LOCALES.map((l) => {
          const active = l === locale;
          return (
            <li key={l}>
              <Link
                to={`${switchLocaleInPath(pathname, l)}${search}${hash}`}
                preventScrollReset
                replace
                lang={LOCALE_META[l].htmlLang}
                hrefLang={LOCALE_META[l].htmlLang}
                aria-current={active ? 'true' : undefined}
                className={`grid min-h-10 min-w-11 place-items-center rounded-full px-2 text-sm font-semibold transition-colors ${
                  active ? 'bg-cream text-ink' : 'text-muted hover:text-cream'
                }`}
              >
                <span>{SHORT[l]}</span>
                <span className="sr-only"> {LOCALE_META[l].nativeName}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

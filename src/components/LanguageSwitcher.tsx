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
      <ul className="flex">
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
                className={`grid min-h-11 min-w-10 place-items-center border-b-2 px-1.5 font-latin text-[0.8125rem] font-bold transition-colors ${
                  active
                    ? 'border-brand text-cream'
                    : 'border-transparent text-muted hover:text-cream'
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

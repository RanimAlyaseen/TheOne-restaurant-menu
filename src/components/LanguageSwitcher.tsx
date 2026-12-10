import { useEffect, useId, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router';
import { LOCALES } from '../domain/types';
import { useI18n } from '../i18n/context';
import { LOCALE_META, storeLocale, switchLocaleInPath } from '../i18n/locale';
import { Icon } from './Icon';

const SHORT: Record<(typeof LOCALES)[number], string> = { tr: 'TR', en: 'EN', ar: 'AR' };

/**
 * One language button that opens a short list (Ranim: not three codes side by
 * side). Keeps the current page, query and section so customers don't lose
 * their place. Closes on Escape, outside click or choice.
 */
export function LanguageSwitcher() {
  const { locale, t } = useI18n();
  const { pathname, search, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const listId = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrap} className="relative">
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 items-center gap-1.5 rounded-full border border-line px-2.5 font-latin text-[0.8125rem] font-bold text-cream hover:border-muted"
      >
        <Icon name="globe" className="size-4 text-brand-text" />
        <span aria-hidden="true">{SHORT[locale]}</span>
        <span className="sr-only">
          {t('language.change')}: {LOCALE_META[locale].nativeName}
        </span>
        <Icon
          name="chevron"
          className={`hidden size-3.5 transition-transform min-[400px]:block ${open ? '-rotate-90' : 'rotate-90'}`}
        />
      </button>
      {open && (
        <ul
          id={listId}
          className="absolute end-0 top-full z-50 mt-2 w-44 overflow-hidden rounded-2xl border border-line bg-surface p-1 shadow-xl"
        >
          {LOCALES.map((l) => {
            const active = l === locale;
            return (
              <li key={l}>
                <Link
                  to={`${switchLocaleInPath(pathname, l)}${search}${hash}`}
                  preventScrollReset
                  replace
                  onClick={() => {
                    storeLocale(l);
                    setOpen(false);
                  }}
                  lang={LOCALE_META[l].htmlLang}
                  hrefLang={LOCALE_META[l].htmlLang}
                  aria-current={active ? 'true' : undefined}
                  className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 text-[0.9375rem] ${
                    active ? 'bg-brand font-semibold text-white' : 'text-cream hover:bg-surface-2'
                  }`}
                >
                  {LOCALE_META[l].nativeName}
                  <span aria-hidden="true" className="font-latin text-xs opacity-70">
                    {SHORT[l]}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

import { useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { LOCALES } from '../../domain/types';
import { I18nProvider } from '../../i18n/I18nProvider';
import { messages } from '../../i18n/messages';
import { LOCALE_META, readStoredLocale, storeLocale } from '../../i18n/locale';
import { Wordmark } from '../../components/Wordmark';

/**
 * First visit: choose a language. Returning visitors skip straight to their
 * saved language. The three greetings are shown in their own language so every
 * visitor recognises their option without reading the others.
 */
export function WelcomePage() {
  const stored = readStoredLocale();
  if (stored) return <Navigate to={`/${stored}`} replace />;
  return (
    <I18nProvider locale="tr">
      <Welcome />
    </I18nProvider>
  );
}

function Welcome() {
  const navigate = useNavigate();
  useEffect(() => {
    document.title = "TheOne · Menü";
  }, []);

  return (
    <main
      id="main"
      className="relative flex min-h-dvh flex-col items-center justify-center overflow-hidden px-5 py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 start-1/2 size-[36rem] -translate-x-1/2 rounded-full border-[3.5rem] border-brand/15 rtl:translate-x-1/2"
      />
      <div className="relative w-full max-w-md text-center">
        <p className="mx-auto mb-8 inline-block rounded-full border border-brand/60 px-3 py-1 text-xs font-medium text-brand-text">
          {messages.tr['concept.badge']} · {messages.en['concept.badge']}
        </p>
        <h1 className="flex justify-center">
          <Wordmark />
        </h1>
        <p className="mt-3 text-sm tracking-wide text-muted">İstanbul</p>

        <div className="mt-12 space-y-3">
          {LOCALES.map((l) => (
            <Link
              key={l}
              to={`/${l}`}
              onClick={(e) => {
                e.preventDefault();
                storeLocale(l);
                navigate(`/${l}`);
              }}
              lang={LOCALE_META[l].htmlLang}
              dir={LOCALE_META[l].dir}
              className="flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border border-line bg-surface px-5 text-start transition-colors hover:border-cream focus-visible:border-cream"
            >
              <span>
                <span className="block font-display text-xl font-semibold text-cream">
                  {LOCALE_META[l].nativeName}
                </span>
                <span className="block text-sm text-muted">{messages[l]['welcome.subtitle']}</span>
              </span>
              <span aria-hidden="true" className="text-2xl text-brand-text rtl:rotate-180">
                →
              </span>
            </Link>
          ))}
        </div>

        <p className="mt-8 text-xs leading-relaxed text-subtle">
          {messages.tr['welcome.remember']}
          <br />
          <span lang="en">{messages.en['welcome.remember']}</span>
        </p>
      </div>
    </main>
  );
}

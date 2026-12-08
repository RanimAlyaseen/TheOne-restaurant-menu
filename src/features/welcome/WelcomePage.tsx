import { useEffect } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { LOCALES } from '../../domain/types';
import { I18nProvider } from '../../i18n/I18nProvider';
import { messages } from '../../i18n/messages';
import { LOCALE_META, readStoredLocale, storeLocale } from '../../i18n/locale';
import { Wordmark } from '../../components/Wordmark';
import { MenuPhoto } from '../../components/MenuPhoto';
import { useMenuState } from '../../app/menuContext';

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
  const { state } = useMenuState();
  const cover = state.status === 'ready' ? state.menu.branch.coverImage : undefined;
  useEffect(() => {
    document.title = "TheOne · Menü";
  }, []);

  return (
    <main id="main" className="min-h-dvh md:grid md:grid-cols-[1.1fr_1fr] md:items-stretch">
      {cover && (
        <MenuPhoto
          image={cover}
          eager
          sizes="(min-width: 768px) 55vw, 100vw"
          className="aspect-[4/3] max-h-[46vh] w-full md:aspect-auto md:h-dvh md:max-h-none"
        />
      )}
      <div className="relative -mt-8 bg-ink px-5 pt-6 pb-10 me-[10%] md:m-0 md:flex md:flex-col md:justify-center md:px-12">
        <h1>
          <Wordmark size="lg" />
        </h1>
        <p className="kicker mt-5 text-brand-text">
          {messages.tr['concept.badge']} · <span lang="en">{messages.en['concept.badge']}</span>
        </p>

        <ol className="mt-8 border-t border-line">
          {LOCALES.map((l, i) => (
            <li key={l}>
              <Link
                to={`/${l}`}
                onClick={(e) => {
                  e.preventDefault();
                  storeLocale(l);
                  navigate(`/${l}`);
                }}
                lang={LOCALE_META[l].htmlLang}
                dir={LOCALE_META[l].dir}
                className="group grid min-h-18 grid-cols-[2rem_1fr_auto] items-center gap-3 border-b border-line text-start"
              >
                <span className="index-n" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span>
                  <span className="headline block text-[1.75rem] text-cream group-hover:text-brand-text">
                    {LOCALE_META[l].nativeName}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {messages[l]['welcome.subtitle']}
                  </span>
                </span>
                <span aria-hidden="true" className="text-xl text-brand-text rtl:rotate-180">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>

        <p className="mt-8 text-xs leading-relaxed text-subtle">
          {messages.tr['welcome.remember']}
          <br />
          <span lang="en">{messages.en['welcome.remember']}</span>
        </p>
      </div>
    </main>
  );
}

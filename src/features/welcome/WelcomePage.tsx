import { Icon } from '../../components/Icon';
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
    <main id="main" className="glow relative min-h-dvh md:grid md:grid-cols-[1.1fr_1fr]">
      <div className="relative">
        {cover && (
          <MenuPhoto
            image={cover}
            eager
            label="tag"
            labelAt="top"
            sizes="(min-width: 768px) 55vw, 100vw"
            className="aspect-[4/3] max-h-[44vh] w-full md:aspect-auto md:h-dvh md:max-h-none"
          />
        )}
        <span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent md:hidden"
        />
      </div>
      <div className="relative -mt-14 px-5 pb-10 md:m-0 md:flex md:flex-col md:justify-center md:px-12">
        <h1>
          <Wordmark size="lg" />
        </h1>
        <p className="mt-3 inline-flex rounded-md border border-brand-text/60 px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-brand-text">
          {messages.tr['concept.badge']} ·{' '}
          <span lang="en">&nbsp;{messages.en['concept.badge']}</span>
        </p>

        <ul className="mt-7 grid gap-2.5">
          {LOCALES.map((l) => (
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
                className="press group flex min-h-18 items-center gap-3 rounded-2xl border border-line bg-surface px-4 py-3 text-start hover:border-muted"
              >
                <span className="min-w-0 flex-1">
                  <span className="tile-name block !text-[1.625rem] text-cream group-hover:text-brand-text">
                    {LOCALE_META[l].nativeName}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {messages[l]['welcome.subtitle']}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-brand text-white"
                >
                  <Icon name="chevron" className="size-5 rtl:rotate-180" />
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-7 text-xs leading-relaxed text-subtle">
          {messages.tr['welcome.remember']}
          <br />
          <span lang="en">{messages.en['welcome.remember']}</span>
        </p>
      </div>
    </main>
  );
}

import { Icon } from '../../components/Icon';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { LOCALES } from '../../domain/types';
import { I18nProvider } from '../../i18n/I18nProvider';
import { messages } from '../../i18n/messages';
import { LOCALE_META, readStoredLocale, storeLocale } from '../../i18n/locale';
import { Wordmark } from '../../components/Wordmark';
import { MenuPhoto } from '../../components/MenuPhoto';
import { useMenuState } from '../../app/menuContext';

/**
 * Every visit starts here (Ranim, 10 Dec 2026): choose a language, then open
 * the menu. A saved choice is preselected. Each option is written in its own
 * language so every visitor recognises theirs.
 */
export function WelcomePage() {
  return (
    <I18nProvider locale="tr">
      <Welcome />
    </I18nProvider>
  );
}

function Welcome() {
  const navigate = useNavigate();
  const [choice, setChoice] = useState<(typeof LOCALES)[number]>('tr');
  // After hydration, preselect the language saved on this device.
  useEffect(() => {
    const stored = readStoredLocale();
    if (stored) queueMicrotask(() => setChoice(stored));
  }, []);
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

        <fieldset className="mt-7">
          <legend className="sr-only">
            {messages.tr['language.label']} · <span lang="en">Language</span> ·{' '}
            <span lang="ar">اللغة</span>
          </legend>
          <ul className="grid gap-2.5">
            {LOCALES.map((l) => {
              const on = choice === l;
              return (
                <li key={l}>
                  <label
                    lang={LOCALE_META[l].htmlLang}
                    dir={LOCALE_META[l].dir}
                    className={`press flex min-h-18 cursor-pointer items-center gap-3 rounded-2xl border bg-surface px-4 py-3 text-start has-focus-visible:outline-3 has-focus-visible:outline-amber ${
                      on ? 'border-brand' : 'border-line hover:border-muted'
                    }`}
                  >
                    <input
                      type="radio"
                      name="language"
                      value={l}
                      checked={on}
                      onChange={() => setChoice(l)}
                      className="sr-only"
                    />
                    <span className="min-w-0 flex-1">
                      <span
                        className={`tile-name block !text-[1.625rem] ${on ? 'text-brand-text' : 'text-cream'}`}
                      >
                        {LOCALE_META[l].nativeName}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {messages[l]['welcome.subtitle']}
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`grid size-7 shrink-0 place-items-center rounded-full border-2 ${
                        on ? 'border-brand bg-brand' : 'border-line'
                      }`}
                    >
                      {on && <span className="size-2.5 rounded-full bg-white" />}
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </fieldset>

        <a
          href={`/${choice}`}
          lang={LOCALE_META[choice].htmlLang}
          dir={LOCALE_META[choice].dir}
          onClick={(e) => {
            e.preventDefault();
            storeLocale(choice);
            navigate(`/${choice}`);
          }}
          className="press mt-5 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-lg font-bold text-white hover:bg-brand-strong"
        >
          {messages[choice]['welcome.open']}
          <Icon name="chevron" className="size-5 rtl:rotate-180" />
        </a>

        <p className="mt-7 text-xs leading-relaxed text-subtle">
          {messages.tr['welcome.remember']}
          <br />
          <span lang="en">{messages.en['welcome.remember']}</span>
        </p>
      </div>
    </main>
  );
}

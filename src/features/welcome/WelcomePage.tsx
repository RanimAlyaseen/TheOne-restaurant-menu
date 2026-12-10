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
    <main
      id="main"
      className="glow relative flex min-h-dvh flex-col md:grid md:grid-cols-[1.1fr_1fr]"
    >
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
      <div className="relative -mt-14 flex flex-1 flex-col px-5 pb-10 md:m-0 md:justify-center md:px-12">
        <h1>
          <Wordmark size="lg" />
        </h1>
        <p className="mt-3 inline-flex self-start rounded-md border border-brand-text/60 px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-brand-text">
          {messages.tr['concept.badge']} ·{' '}
          <span lang="en">&nbsp;{messages.en['concept.badge']}</span>
        </p>

        {/* Choices sit in the middle of the free space (Ranim, 10 Dec 2026). */}
        <div className="my-auto py-8 md:my-0 md:py-0 md:pt-10">
          <fieldset>
            <legend className="sr-only">
              {messages.tr['language.label']} · <span lang="en">Language</span> ·{' '}
              <span lang="ar">اللغة</span>
            </legend>
            {/* Just the three languages, no captions (Ranim, 10 Dec 2026). */}
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-line bg-surface p-1">
              {LOCALES.map((l) => {
                const on = choice === l;
                return (
                  <label
                    key={l}
                    lang={LOCALE_META[l].htmlLang}
                    dir={LOCALE_META[l].dir}
                    className={`press grid min-h-14 cursor-pointer place-items-center rounded-xl px-1 text-center text-base font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-amber ${
                      on ? 'bg-cream text-ink' : 'text-muted hover:text-cream'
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
                    {LOCALE_META[l].nativeName}
                  </label>
                );
              })}
            </div>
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
            className="press mt-4 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-lg font-bold text-white hover:bg-brand-strong"
          >
            {messages[choice]['welcome.open']}
            <Icon name="chevron" className="size-5 rtl:rotate-180" />
          </a>
        </div>
      </div>
    </main>
  );
}

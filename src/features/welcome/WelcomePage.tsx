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

  // Option B (Ranim, 10 Dec 2026): full-screen photo, one dark card in the middle.
  return (
    <main
      id="main"
      className="relative grid min-h-dvh place-items-center overflow-hidden px-5 py-10 text-center"
    >
      {cover && (
        <MenuPhoto
          image={cover}
          eager
          label="tag"
          labelAt="top"
          sizes="100vw"
          className="!absolute inset-0"
        />
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/80"
      />
      <div className="relative flex w-full max-w-sm flex-col items-center rounded-3xl border border-white/10 bg-ink/85 px-5 pt-7 pb-5 shadow-2xl backdrop-blur-md">
        <h1>
          <Wordmark size="lg" />
        </h1>
        <p className="mt-3 inline-flex rounded-md border border-brand-text/70 px-2 py-0.5 text-[0.6875rem] font-semibold tracking-wide text-brand-text">
          {messages.tr['concept.badge']} ·{' '}
          <span lang="en">&nbsp;{messages.en['concept.badge']}</span>
        </p>

        <div className="mt-7 w-full">
          <fieldset>
            <legend className="sr-only">
              {messages.tr['language.label']} · <span lang="en">Language</span> ·{' '}
              <span lang="ar">اللغة</span>
            </legend>
            {/* Just the three languages, no captions (Ranim, 10 Dec 2026). */}
            <div className="grid grid-cols-3 gap-1 rounded-2xl border border-white/15 bg-black/40 p-1">
              {LOCALES.map((l) => {
                const on = choice === l;
                return (
                  <label
                    key={l}
                    lang={LOCALE_META[l].htmlLang}
                    dir={LOCALE_META[l].dir}
                    className={`press grid min-h-14 cursor-pointer place-items-center rounded-xl px-1 text-center text-base font-bold transition-colors has-focus-visible:outline-3 has-focus-visible:outline-amber ${
                      on ? 'bg-cream text-ink' : 'text-white/70 hover:text-white'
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
            className="press mt-3 flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-brand px-5 text-lg font-bold text-white hover:bg-brand-strong"
          >
            {messages[choice]['welcome.open']}
            <Icon name="chevron" className="size-5 rtl:rotate-180" />
          </a>
        </div>
      </div>
    </main>
  );
}

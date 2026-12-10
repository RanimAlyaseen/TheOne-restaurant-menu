import { Link } from 'react-router';
import { useContext } from 'react';
import { I18nContext } from '../../i18n/context';
import { messages } from '../../i18n/messages';
import { readStoredLocale } from '../../i18n/locale';

/** Works with or without an I18nProvider (unknown top-level routes have none). */
export function NotFoundPage({ standalone = false }: { standalone?: boolean }) {
  const ctx = useContext(I18nContext);
  const locale = ctx?.locale ?? readStoredLocale() ?? 'tr';
  const m = messages[locale];
  const body = (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="tile-name !text-[4.5rem] text-brand-text">404</p>
      <h1 className="tile-name mt-3 !text-[2rem]">{m['notFound.title']}</h1>
      <p className="mt-2 text-muted">{m['notFound.body']}</p>
      <Link
        to={`/${locale}`}
        className="press mt-8 inline-flex min-h-12 items-center rounded-xl bg-cream px-6 font-semibold text-ink"
      >
        {m['notFound.cta']}
      </Link>
    </div>
  );
  return standalone || !ctx ? <main id="main">{body}</main> : body;
}

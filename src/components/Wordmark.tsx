import { useI18n } from '../i18n/context';

const BRANCH = { tr: 'Demo', en: 'Demo', ar: 'التجريبي' };

/**
 * Temporary typographic identity. The official TheOne logo is NOT used
 * until brand permission is granted (docs/DECISIONS.md, ADR-006).
 */
export function Wordmark({ compact = false }: { compact?: boolean }) {
  const { pick } = useI18n();
  return (
    <span className={`flex flex-col ${compact ? 'items-start' : 'items-center'}`}>
      <span
        dir="ltr"
        className={`font-display font-extrabold tracking-tight whitespace-nowrap text-cream ${
          compact ? 'text-xl leading-none' : 'text-5xl leading-none sm:text-6xl'
        }`}
      >
        TheOne<span className="text-brand-text">’</span>s
      </span>
      <span
        className={`font-sans font-semibold uppercase text-muted ${
          compact ? 'mt-1 text-[0.65rem] tracking-[0.2em]' : 'mt-3 text-sm tracking-[0.3em]'
        }`}
      >
        {pick(BRANCH)}
      </span>
    </span>
  );
}

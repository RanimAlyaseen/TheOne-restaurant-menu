import { BRAND_NAME, BRAND_TAGLINE } from '../brand';

/**
 * Typographic wordmark in condensed capitals for the fictional demo
 * restaurant (ADR-030). No real restaurant's logo is used.
 */
export function Wordmark({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const lg = size === 'lg';
  return (
    <span className="inline-flex flex-col leading-none" lang="en" dir="ltr">
      <span
        className={`font-latin font-extrabold whitespace-nowrap text-cream [font-stretch:62%] ${
          lg ? 'text-5xl tracking-[0.005em] sm:text-6xl' : 'text-[1.25rem] tracking-[0.01em]'
        }`}
      >
        {BRAND_NAME.toUpperCase()}
        <span aria-hidden="true" className="text-brand">
          .
        </span>
      </span>{' '}
      <span
        className={`font-latin font-semibold text-muted ${
          lg ? 'mt-2 text-xs tracking-[0.5em]' : 'mt-1 text-[0.53rem] tracking-[0.42em]'
        }`}
      >
        {BRAND_TAGLINE}
      </span>
    </span>
  );
}

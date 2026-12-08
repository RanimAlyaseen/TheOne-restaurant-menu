/**
 * Temporary typographic identity in condensed capitals. The official Big
 * TheOne's logo is NOT used until brand permission is granted (ADR-006).
 */
export function Wordmark({ size = 'sm' }: { size?: 'sm' | 'lg' }) {
  const lg = size === 'lg';
  return (
    <span className="inline-flex flex-col leading-none" lang="en" dir="ltr">
      <span
        className={`font-latin font-extrabold whitespace-nowrap text-cream [font-stretch:62%] ${
          lg ? 'text-5xl tracking-[0.005em] sm:text-6xl' : 'text-[1.375rem] tracking-[0.01em]'
        }`}
      >
        THEONE
      </span>{' '}
      <span
        className={`font-latin font-semibold text-muted ${
          lg ? 'mt-2 text-xs tracking-[0.5em]' : 'mt-1 text-[0.53rem] tracking-[0.42em]'
        }`}
      >
        DIGITAL MENU
      </span>
    </span>
  );
}

import { useEffect, useRef } from 'react';
import { useI18n } from '../i18n/context';
import { Icon } from './Icon';

export function SearchBox({
  value,
  onChange,
  focusOnMount = false,
}: {
  value: string;
  onChange: (value: string) => void;
  focusOnMount?: boolean;
}) {
  const { t } = useI18n();
  const ref = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (focusOnMount) ref.current?.focus();
  }, [focusOnMount]);

  return (
    <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
      <label htmlFor="menu-search" className="sr-only">
        {t('home.searchLabel')}
      </label>
      <Icon
        name="search"
        className="pointer-events-none absolute start-4 top-1/2 size-5 -translate-y-1/2 text-subtle"
      />
      <input
        ref={ref}
        id="menu-search"
        type="search"
        inputMode="search"
        enterKeyHint="search"
        autoComplete="off"
        spellCheck={false}
        maxLength={60}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape' && value) {
            e.preventDefault();
            onChange('');
          }
        }}
        placeholder={t('home.searchPlaceholder')}
        className="h-12 w-full rounded-xl border border-line bg-surface/90 ps-12 pe-14 text-base text-cream outline-none placeholder:text-subtle focus:border-brand focus-visible:outline-3 focus-visible:outline-amber [&::-webkit-search-cancel-button]:appearance-none"
      />
      {value && (
        <button
          type="button"
          onClick={() => {
            onChange('');
            ref.current?.focus();
          }}
          className="absolute end-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center text-muted hover:text-cream"
          aria-label={t('search.clear')}
        >
          <Icon name="close" className="size-5" />
        </button>
      )}
    </form>
  );
}

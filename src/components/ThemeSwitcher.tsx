import { useEffect, useState } from 'react';
import { useI18n } from '../i18n/context';
import { readTheme, saveTheme, type Theme } from '../theme/theme';
import { Icon } from './Icon';

/** One button on the home page that flips between the light and the dark look. */
export function ThemeSwitcher() {
  const { t } = useI18n();
  // Prerendered HTML is light; the stored choice is read after hydration.
  const [theme, setTheme] = useState<Theme>('light');
  useEffect(() => {
    queueMicrotask(() => setTheme(readTheme()));
  }, []);
  const next: Theme = theme === 'dark' ? 'light' : 'dark';
  return (
    <button
      type="button"
      onClick={() => {
        saveTheme(next);
        setTheme(next);
      }}
      className="press inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 text-sm font-semibold text-cream hover:border-muted"
      aria-label={next === 'dark' ? t('theme.toDark') : t('theme.toLight')}
      data-testid="theme-switch"
    >
      <Icon name={next === 'dark' ? 'moon' : 'sun'} className="size-4.5 text-brand-text" />
      <span aria-hidden="true">{next === 'dark' ? t('theme.dark') : t('theme.light')}</span>
    </button>
  );
}

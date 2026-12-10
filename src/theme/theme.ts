/**
 * Light (default) or dark look, chosen by the guest (Ranim, 10 Dec 2026, ADR-023).
 * The choice is kept in localStorage and applied as <html data-theme="dark">.
 */
export type Theme = 'light' | 'dark';
export const THEME_KEY = 'bm.theme';

function storage(): Storage | undefined {
  try {
    return typeof window === 'undefined' ? undefined : window.localStorage;
  } catch {
    return undefined;
  }
}

export function readTheme(): Theme {
  try {
    return storage()?.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(theme: Theme): void {
  if (typeof document === 'undefined') return;
  if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
}

export function saveTheme(theme: Theme): void {
  applyTheme(theme);
  try {
    storage()?.setItem(THEME_KEY, theme);
  } catch {
    /* The choice just won't persist. */
  }
}

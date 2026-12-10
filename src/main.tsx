import '@fontsource-variable/archivo/standard.css';
import '@fontsource-variable/alexandria';
import '@fontsource-variable/noto-naskh-arabic';
import './styles/index.css';
import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router';
import { createAppRouter } from './app/router';
import { readStoredLocale } from './i18n/locale';
import { applyTheme, readTheme } from './theme/theme';

// Apply the saved look before React renders, so a dark-theme guest sees little flash.
applyTheme(readTheme());

const container = document.getElementById('root')!;
const router = createAppRouter();
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);

/**
 * Pages are prerendered at build time (ADR-013). Hydrate only when the HTML in
 * the page was rendered for this exact URL; otherwise (SPA fallback, 404, or a
 * returning visitor on the welcome page who is redirected) render from scratch.
 */
const normalise = (p: string) => (p.length > 1 ? p.replace(/\/+$/, '') : p);
const prerenderedFor = container.dataset.prerendered;
const here = normalise(window.location.pathname);
const canHydrate =
  prerenderedFor !== undefined &&
  prerenderedFor === here &&
  // Search results (?q=) are not in the static HTML.
  !new URLSearchParams(window.location.search).has('q') &&
  !(here === '/' && readStoredLocale());

if (canHydrate) {
  hydrateRoot(container, app);
} else {
  container.textContent = '';
  createRoot(container).render(app);
}

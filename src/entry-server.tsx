/**
 * Build-time prerendering entry (ADR-013). Renders one URL to static HTML with
 * the same routes and providers as the browser app. Used only by
 * scripts/prerender.ts; never shipped to the browser.
 */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from 'react-router';
import { routes } from './app/router';
import { menuSnapshot } from './data/menu';
import { LOCALES, type Locale } from './domain/types';
import { LOCALE_META, isLocale } from './i18n/locale';
import { messages } from './i18n/messages';
import { BRAND_NAME } from './brand';

export interface RenderedPage {
  html: string;
  htmlLang: string;
  dir: 'ltr' | 'rtl';
  locale: Locale;
  title: string;
}

const handler = createStaticHandler(routes);

function titleFor(pathname: string, locale: Locale): string {
  const [, , kind, id] = pathname.split('/');
  const pick = (t: Record<Locale, string>) => t[locale] || t.tr;
  if (pathname === '/') return `${BRAND_NAME} · Menü`;
  if (kind === 'menu') {
    const g = menuSnapshot.groups.find((x) => x.id === id);
    if (g) return `${pick(g.name)} · ${BRAND_NAME}`;
  }
  if (kind === 'item') {
    const p = menuSnapshot.products.find((x) => x.id === id);
    if (p) return `${pick(p.name)} · ${BRAND_NAME}`;
  }
  if (kind === 'admin') return `${messages[locale]['admin.title']} · ${BRAND_NAME}`;
  if (kind === 'info') return `${messages[locale]['info.title']} · ${BRAND_NAME}`;
  return `${BRAND_NAME} ${pick(menuSnapshot.branch.branchName)} · ${messages[locale]['menu.backToMenu']}`;
}

export async function render(pathname: string): Promise<RenderedPage> {
  const request = new Request(`http://localhost${pathname}`);
  const context = await handler.query(request);
  if (context instanceof Response) throw new Error(`Unexpected redirect for ${pathname}`);
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </StrictMode>,
  );
  const seg = pathname.split('/')[1];
  const locale: Locale = isLocale(seg) ? seg : 'tr';
  const meta = LOCALE_META[locale];
  return {
    html,
    htmlLang: meta.htmlLang,
    dir: meta.dir,
    locale,
    title: titleFor(pathname, locale),
  };
}

/** Every URL worth prerendering: welcome, and per language home, menu, items, info. */
export function prerenderPaths(): string[] {
  const paths = ['/'];
  for (const l of LOCALES) {
    paths.push(`/${l}`, `/${l}/info`, `/${l}/admin`);
    paths.push(`/${l}/menu`);
    for (const p of menuSnapshot.products) paths.push(`/${l}/item/${p.id}`);
  }
  return paths;
}

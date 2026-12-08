// Build-time prerendering (ADR-013). Run after `vite build` and the SSR build:
//   node scripts/prerender.mjs
// Writes one static HTML file per route into dist/, with the rendered markup,
// correct <html lang/dir>, a page title and preloads for the fonts that page
// needs first. dist/404.html keeps the empty shell for unknown URLs.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = path.resolve(import.meta.dirname, '..');
const dist = path.join(root, 'dist');
const ssrEntry = path.join(root, 'node_modules/.tmp/ssr/entry-server.js');
const { render, prerenderPaths } = await import(pathToFileURL(ssrEntry).href);

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8');
const assets = fs.readdirSync(path.join(dist, 'assets'));
const asset = (prefix) => {
  const hit = assets.find((f) => f.startsWith(prefix) && f.endsWith('.woff2'));
  if (!hit) throw new Error(`Font not found in dist/assets: ${prefix}*`);
  return `/assets/${hit}`;
};

// Fonts used above the fold, per language. Kept short on purpose: every
// preload competes with the CSS and JS for bandwidth.
const preloads = {
  tr: [
    asset('figtree-latin-wght-normal'),
    asset('figtree-latin-ext-wght-normal'),
    asset('bricolage-grotesque-latin-wght-normal'),
  ],
  en: [asset('figtree-latin-wght-normal'), asset('bricolage-grotesque-latin-wght-normal')],
  ar: [
    asset('ibm-plex-sans-arabic-arabic-400-normal'),
    asset('ibm-plex-sans-arabic-arabic-700-normal'),
  ],
};

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The untouched shell becomes the 404 page (served with HTTP 404 by Cloudflare Pages).
fs.writeFileSync(path.join(dist, '404.html'), template);

let count = 0;
for (const url of prerenderPaths()) {
  const page = await render(url);
  const links = preloads[page.locale]
    .map((href) => `<link rel="preload" href="${href}" as="font" type="font/woff2" crossorigin />`)
    .join('\n    ');
  const html = template
    .replace(/<html lang="[^"]*" dir="[^"]*">/, `<html lang="${page.htmlLang}" dir="${page.dir}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(page.title)}</title>\n    ${links}`)
    .replace(
      '<div id="root"></div>',
      `<div id="root" data-prerendered="${url}">${page.html}</div>`,
    );
  if (html === template) throw new Error(`Template markers not found for ${url}`);
  // /en/menu/breakfast -> dist/en/menu/breakfast.html (served without a trailing-slash redirect)
  const file = url === '/' ? path.join(dist, 'index.html') : path.join(dist, `${url}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
  count++;
}
console.log(`prerendered ${count} pages`);

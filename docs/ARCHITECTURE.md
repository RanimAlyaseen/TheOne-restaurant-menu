# Architecture

Describes the code as it exists today (Release 1 preview) and the intended upgrade path. Decisions and their rationale: [DECISIONS.md](DECISIONS.md). Types: [DATA-MODEL.md](DATA-MODEL.md).

## A. System context

```mermaid
flowchart LR
  customer([Restaurant customer<br/>phone, TR/EN/AR]) -- scans QR, browses --> site[Digital menu<br/>static web app]
  staff([Restaurant staff]) -. takes orders in person .-> customer
  mgmt([Restaurant management]) -. approves content, prices, brand use .-> nemo
  nemo([NemoTech]) -- builds and deploys --> site
  site -- served over HTTPS by --> host[(Static host<br/>Cloudflare Pages, proposed)]
  site -. future: review link .-> google[(Google Business Profile)]
  site -. future: directions .-> maps[(Google Maps)]
  subgraph future [Release 2, not built]
    api[Menu API<br/>Workers] --> db[(D1)]
    api --> media[(R2 images)]
    admin([Authorised staff]) -- managed auth --> api
  end
  site -. future reads .-> api
```

**Trust boundary today:** the browser receives only public, read-only static files. There are no accounts, inputs sent to a server, cookies or third-party scripts. The only user input (search text) never leaves the device.

## B. Containers

| Container              | Today                                                | Release 2                                                    |
| ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------ |
| Frontend app           | React 19 SPA, built by Vite into `dist/`             | Same app, `ApiMenuRepository`                                |
| Static assets          | Self-hosted fonts, favicon, `_headers`, `404.html`   | + approved images from R2                                    |
| Localization resources | `src/i18n/messages/{tr,en,ar}.ts`                    | Same; product text moves to DB                               |
| Menu data source       | Typed modules `src/data/**` compiled into the bundle | Cloudflare D1 via a Worker API                               |
| API                    | —                                                    | Cloudflare Worker (read API public, write API authenticated) |
| Media storage          | —                                                    | Cloudflare R2                                                |
| Hosting                | Local `vite preview`; Pages + Access prepared        | Pages + custom domain owned by the restaurant                |

## C. Frontend components

```mermaid
flowchart TB
  main[main.tsx] --> router[app/router.tsx<br/>routes]
  router --> root[RootLayout<br/>MenuProvider + ScrollRestoration]
  root --> welcome[features/welcome<br/>WelcomePage]
  root --> locale[LocaleLayout<br/>validates :lang, saves preference]
  locale --> i18n[i18n/I18nProvider<br/>t(), pick(), lang/dir]
  locale --> shell[components/AppShell<br/>concept bar, header, LanguageSwitcher]
  shell --> home[features/menu/HomePage<br/>search, promos, group tiles]
  shell --> group[features/menu/GroupPage<br/>sticky tabs, section chips, scroll-spy]
  shell --> product[features/product/ProductPage]
  shell --> info[features/info/InfoPage]
  home & group --> row[features/product/ProductRow]
  row --> price[components/PriceTag]
  home --> search[lib/search.ts]
  home & group & product --> promo[lib/promotions.ts]
  root --> repo[data/repository.ts<br/>MenuRepository]
  repo --> data[data/menu.ts + products/*]
  group & product --> menuLib[lib/menu.ts<br/>group/category tree]
```

| Layer               | Folder                             | Rule                                                                               |
| ------------------- | ---------------------------------- | ---------------------------------------------------------------------------------- |
| Domain model        | `src/domain`                       | Types only, no React                                                               |
| Data access         | `src/data`                         | Only place that knows where data comes from                                        |
| Application logic   | `src/lib`                          | Pure functions, unit-tested (search, price, promotions, tree building, URL safety) |
| Localization        | `src/i18n`                         | UI strings and locale helpers; no strings hard-coded in components                 |
| Routing / app state | `src/app`                          | Router, menu loading state (`loading`/`error`/`ready`)                             |
| UI                  | `src/components`, `src/features/*` | Presentational; depend on domain types and `lib`                                   |

State: menu data in one context (`MenuProvider`), locale from the URL, search query in the URL (`?q=`). No global store library.

## D. Data architecture

See [DATA-MODEL.md](DATA-MODEL.md). Key points: stable string IDs, `LocalizedText` for every customer-facing string, `Price` with origin/confidence/verification, `SourceReference` to the photo, `Promotion` with dates, active flag, branch and `isExample`.

## E. Build and deployment

```mermaid
flowchart LR
  src[src/ + menu data] --> vb[vite build<br/>client bundle]
  src --> ssr[vite build --ssr<br/>entry-server.tsx]
  vb --> pre[scripts/prerender.mjs<br/>589 static pages + 404.html]
  ssr --> pre
  pre --> chk[scripts/check-dist.mjs<br/>no internal files, headers, noindex]
  chk --> dist[(dist/)]
  dist -. after approval: wrangler pages deploy .-> pages[Cloudflare Pages<br/>Direct Upload]
  pages --> access{Cloudflare Access<br/>named emails, email PIN}
  reviewer([Allowed reviewer]) --> access
  anon([Anyone else]) -. denied .-> access
```

| Stage                            | How                                                                                                                                                                                                                                |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Local dev                        | `npm run dev` (Vite dev server, client-rendered)                                                                                                                                                                                   |
| Production build                 | `npm run build`: type check, client build, SSR build, prerender of every route into `dist/` (ADR-013)                                                                                                                              |
| Build guard                      | `npm run check:dist` fails on source maps, photos, docs, source files, `.env`, missing headers or missing `noindex`                                                                                                                |
| Local preview                    | `npm run preview` serves `dist/` on :4173 (used by Playwright)                                                                                                                                                                     |
| CI                               | `.github/workflows/ci.yml` on every PR and push to `main`: type check, lint, format, unit tests, build + prerender, dist check, audit, Playwright on Chromium, Firefox and WebKit. Third-party actions pinned to commit SHAs.      |
| Hosting (prepared, not deployed) | Cloudflare Pages Direct Upload project `menu-demo-preview`, protected by Cloudflare Access on the production and all preview hostnames. See [`deploy/cloudflare/README.md`](../deploy/cloudflare/README.md) and ADR-015. |
| Routing on the host              | Each route is a static file (`/en/menu/breakfast` → `en/menu/breakfast.html`). No SPA catch-all; unknown URLs return `404.html` with status 404.                                                                                   |
| DNS                              | None for the preview. Release 2: restaurant-owned domain                                                                                                                                                                           |
| Caching                          | `/assets/*` immutable for 1 year (hashed filenames); HTML revalidated                                                                                                                                                              |
| Environment config               | None needed; no secrets exist. Release 2 secrets go in Workers secrets, never in the frontend                                                                                                                                      |
| Upgrade path                     | Add Worker API + D1, switch repository implementation (an API repository omits `getMenuSync` and the prerender reads from the API at build time), add authenticated admin as a separate app behind managed auth                    |

## F. Security architecture

See [SECURITY.md](SECURITY.md) for threats and controls. Summary: static and read-only; strict CSP with `'self'` only; no third-party scripts, fonts or analytics; external URLs pass `safeExternalUrl` (https only) and open with `rel="noopener noreferrer"`; React escaping everywhere and a lint rule forbidding `dangerouslySetInnerHTML`.

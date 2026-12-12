# Decisions (ADR log)

Short Architecture Decision Records. Status: Accepted unless noted.

## ADR-001 Static SPA for the preview, no backend

- **Context:** The preview must be real, fast and cheap, with no staff editing yet.
- **Decision:** React + TypeScript + Vite single-page app; menu data compiled in as typed modules; hosted as static files.
- **Consequences:** No server, database or secrets to secure. Price changes need a rebuild until Release 2. Alternatives considered: Next.js/Astro (SSG would improve LCP but adds framework weight; revisit in Milestone 5, see ADR-009).

## ADR-002 Repository boundary for data access

- **Decision:** Components read the menu through `MenuRepository.getMenu(branchId)` (`src/data/repository.ts`). Today `StaticMenuRepository`; later an `ApiMenuRepository` backed by a Worker + D1.
- **Consequences:** Swapping the data source does not touch UI code. The async interface already handles loading and error states.

## ADR-003 Language in the URL, preference in localStorage

- **Decision:** Routes are `/:lang/...` (`tr`, `en`, `ar`). The chosen language is also saved in `localStorage` (`bm.locale`) so `/` redirects returning visitors. Language switching swaps only the first path segment.
- **Why:** Shareable, testable URLs; no cookies; customers keep their place when switching. Storage failures (private mode) degrade gracefully.

## ADR-004 Own minimal i18n layer instead of a library

- **Decision:** ~60 UI strings per language in `src/i18n/messages/*.ts`, typed so `en`/`ar` must have every Turkish key; product text lives in the data as `LocalizedText`.
- **Why:** i18next or FormatJS would add 20–40 KB for features we don't need (plural rules beyond counts, lazy namespaces). Missing keys fail the type check and `messages.test.ts`.
- **Revisit:** if content editing moves to a CMS with many strings.

## ADR-005 No food photography in the preview

- **Context:** No approved photos of the restaurant's dishes exist. Stock photos would misrepresent what is served; scraping other branches is not allowed.
- **Decision:** A typography-led list design (Direction A, see UX-STRATEGY.md). The data model supports `image` with a mandatory `rights` field; the UI will show images when approved ones exist.
- **Consequences:** Honest presentation; less visual appetite. The client pitch should include "we photograph your dishes" as a Release 2 item.

## ADR-006 Temporary typographic identity, no official logo

- **Decision:** The restaurant name is set in the project display font with a red accent. No real restaurant's logo or printed-menu artwork is reproduced (see ADR-030).

## ADR-007 Prices shown, clearly marked as unconfirmed

- **Decision:** Show transcribed prices (they are the main reason to open a menu) with a persistent "Unofficial concept" bar and an explanation on the info page. Handwritten-sticker and low-confidence prices are marked on the detail view; the single low-confidence price shows an asterisk in lists. Items without a price say "Ask staff for the price".
- **Alternative rejected:** hiding all prices would make the demo far less convincing.
- **Before public sharing:** owner should confirm this approach (see ROADMAP approval items).

## ADR-008 Seven top-level groups, one group per screen

- See UX-STRATEGY.md §Information architecture. The printed menu's ~30 sections become 7 groups and 27 categories, with all 187 entries preserved.

## ADR-009 Performance budget and the LCP gap (resolved by ADR-013)

- **Measured:** Lighthouse mobile (simulated slow 4G) LCP 2.7–3.0 s, above the 2.5 s target, because the app renders client-side after ~130 KB (gzip) of JavaScript.
- **Decision for now:** accept for the preview; field data on real phones over Wi-Fi will be measured after deployment.
- **Planned fix (Milestone 5):** prerender each route to static HTML at build time (keeps hosting static) and preload the primary Latin font.

## ADR-010 Tooling versions

- TypeScript 6.0 (not 7.0) because `typescript-eslint` 8.x supports `<6.1`. React 19, React Router 7, Vite 8, Tailwind CSS 4, Vitest 5, Playwright 1.65, ESLint 9 (`@eslint/js` 10 requires ESLint 10, which other plugins don't support yet). Versions checked on npm on 8 Dec 2026.

## ADR-011 Cloudflare Pages for the preview host (proposed, not deployed; hosting details superseded by ADR-013 and ADR-015)

- Free tier, HTTPS, custom headers (`public/_headers`) and SPA fallback (`public/_redirects`). Access control for a private preview: Cloudflare Access (included in the Zero Trust free plan for small teams; confirm current limits before setup) rather than relying on `noindex`. **Deployment awaits owner approval.**

## ADR-012 No inlined assets, so the CSP can stay strict

**Status:** accepted. **Context:** Vite inlines files under 4 KB as `data:` URIs. Several Arabic font subsets were inlined, and Chrome refused them under `font-src 'self'` (seen in a real browser check on 2026-12-08). **Decision:** set `build.assetsInlineLimit: 0` so every asset is a same-origin file, and keep `font-src 'self'` without `data:`. **Consequence:** a few more small requests (23 files in `dist/assets`), which HTTP/2 and immutable caching make cheap. Re-checked: 0 CSP errors on 6 routes and all three font families load.

## ADR-013 Build-time prerendering of every page

**Status:** accepted (Milestone Review 01). **Context:** Lighthouse showed LCP 2.55–3.15 s and Arabic CLS up to 0.142 (median of 3 runs). LCP breakdown: the HTML was an empty `<div id="root">`, so nothing could paint until 130 KB gzip of JavaScript had downloaded and run. CLS came from web fonts swapping in after the first paint (the footer and the language switcher moved). **Decision:** after `vite build`, an SSR build of `src/entry-server.tsx` renders all 589 routes (welcome, 3 languages × home, info, 7 groups, 187 items) into static HTML with the correct `lang`/`dir` and title, plus `<link rel="preload">` for the 2–3 fonts each language needs first. The browser hydrates when the HTML matches the URL and renders from scratch otherwise (404, `?q=` searches, returning visitor on `/`). Menu data is read synchronously from the repository (`getMenuSync`) so the server and first client render match. Pages are written as `/en/menu/breakfast.html` so Cloudflare Pages serves them without a trailing-slash redirect. The SPA catch-all in `_redirects` was removed; unknown URLs get `404.html` with HTTP 404. **Result:** LCP 0.75 s, CLS ≤ 0.001 on all 4 measured pages (see TEST-RESULTS). **Cost:** `dist/` grows to 5.3 MB of HTML (fine for Pages: 590 files of a 20,000 limit); a data change needs a rebuild, which Release 1 already did.

## ADR-014 Photos: licensed examples only at group level, labelled

**Status:** accepted, no photos added yet. **Context:** The brief asks for attractive, helpful food photography; the restaurant has supplied none and has not approved use of its own. Stock photos of a specific dish would misrepresent what the guest gets. **Decision:** `MenuImage` records licence, credit, source page and `isExample` next to every photo. `imageProblems()` gates display: example (stock) photos may only be used as group covers and always carry a visible "Example photo" label; a product may only show a restaurant-owned photo of that dish; every image must be a same-origin file with fixed width/height (no layout shift, CSP-compatible). A data test runs the gate over the whole dataset. **Status of content:** no image files were added. Downloading from photo libraries was not possible from the build environment, and adding files needs Ranim's approval of the specific photos.

## ADR-015 Private preview behind Cloudflare Access (prepared, not applied)

**Status:** proposed; configuration in `deploy/cloudflare/`. Supersedes the hosting part of ADR-011. **Decision:** Direct Upload Pages project (no Git integration, so nothing deploys automatically), two Access applications covering the production hostname and `*.` preview hostnames, One-time PIN login, named-email allowlist only, 24 h sessions. `npm run check:dist` guards what is uploaded; `scripts/verify-private-preview.sh` proves anonymous visitors are redirected to Access. Nothing is created until Ranim approves.

## ADR-016 Concept B design and a labelled photo on every dish

**Status:** accepted by Ranim on 8 Dec 2026 (Gate 2). Changes ADR-014 and the visual parts of `docs/DESIGN-SYSTEM.md`.
**Context:** The Gate 2 prototypes (`design/concepts/`, branch `design/concepts`) compared a warm cream direction (A) with a bold black and red editorial one (B). Ranim chose B and asked for a photo on every dish and drink.
**Decision:** The app uses Concept B: black, cream and one signal red; Archivo condensed capitals for headings; Alexandria for Arabic headings and Noto Naskh Arabic for Arabic reading text (from Concept A); numbered index; printed-menu rows with dotted price leaders. Every product may now carry a licensed stock photo. The rights gate (`imageProblems`) still requires a same-origin file, fixed size, alt text in three languages, a credit, the licence page, and `isExample: true` for every stock photo, which shows a visible "Illustrative photo" label. Licence evidence is in `content/photos.json` and `docs/PHOTOS.md`; `scripts/process-photos.py` makes the AVIF and WebP variants and `src/data/photos.ts`.
**Consequences:** Guests see food everywhere, but none of the photos shows this restaurant's own dishes. They must be replaced with the restaurant's photos before any public launch, and the label stays until then.

## ADR-017: Compact photo menu layout and photo audit

**Status:** proposed, 8 Dec 2026. Home and the Breakfast page only, waiting for Ranim's approval before the rest. Changes the layout parts of ADR-016.
**Context:** Ranim rejected the editorial layout as a magazine rather than a menu and asked for a compact, efficient QR-menu layout like the ones guests already know (common patterns only, no third-party assets or branding).
**Decision:** Home is a two-column grid of category photo cards in the order Breakfast, Quick Bites, Main Dishes, Salads, Desserts, Drinks, Nargile, with no lead banner or numbering. Category pages have no banner or visible title (the active tab names the group; the `h1` is for screen readers) so dishes start right under the sticky tabs. Dish rows show name, Turkish name, a two-line description, the price and the photo beside them. The phone header is one 56 px row. Photos are audited per dish: one that shows the wrong dish or ingredients, or whose licence chain is unclear, is removed (`rejectedPhotos` in `src/data/photoAssignments.ts`), and that dish shows no photo rather than a generic one.
**Update (Ranim, same night):** the home page now opens with campaigns and items marked new (`Product.isNew`, set only when the restaurant says so; none yet), then every group with all of its sections as swipeable photo rows, instead of seven group tiles. Category pages get their own top bar (back, title, search, language), rounded section pills and a categories sheet. Signature details: red price tickets with a punched hole, a perforated "show your waiter" slip, red-bar section titles, a warm red glow and an "Afiyet olsun!" greeting.
**Consequences:** Fewer dishes have photos, but every photo shown matches its dish. The audit now covers every group: 54 dish photos are removed (20 breakfast and rawpixel, 34 more on 8 Dec, including the six nargile flavour lists), so those items show no photo.

## ADR-018: Written descriptions for items the menu leaves blank

**Status:** accepted by Ranim, 9 Dec 2026. Changes the "never invent descriptions" rule for this one case.
**Context:** 70 items are printed with name and price only. Ranim: an empty description looks unfinished; even a lemon cheesecake deserves a short, appetising line.
**Decision:** `src/data/descriptions.ts` holds one short TR/EN/AR line per blank item, describing what the dish generally is in a warm tone. They claim no weights, counts, prices or house-specific ingredients. They are used only where the printed menu has no description (a test enforces this) and are marked `descriptionWritten` in the data. The detail page also drops the "show your waiter" card, the price-origin and translation-status lines, and the footer no longer repeats the concept paragraph on every page (it stays on Info and the welcome badge). Where a section note already says to ask staff for prices (nargile), rows no longer repeat it.
**Consequences:** The restaurant must confirm or correct the 70 written lines before launch; until then they are NemoTech's wording, not the menu's.

## ADR-019: The home page is a one-page menu

**Status:** accepted by Ranim, 9 Dec 2026 (desktop first; she then chose the same for phones).
**Decision:** The home page shows the greeting, search and campaigns, then every group and dish on one page. Phones get a sticky row of group tabs that follows the scroll (a tap lands the group title just under the bar); at 1024 px and wider the greeting and search sit beside the campaigns and a sticky side menu lists every group and section, highlighting the current one. Layout is pure CSS (no width check in JS), so the prerendered page is the real page. The category pages stay for links from dish pages and old bookmarks.
**Consequences:** No more swipeable section rows on the home page. The home page is heavier (about 320 KB of HTML); the first dish photos load eagerly so the largest paint stays near 1.2 s on the phone profile.

## ADR-020: Welcome → section cards → one-page menu

**Status:** accepted by Ranim, 10 Dec 2026. Refines ADR-019.
**Decision:** Every visit opens on the welcome page: pick a language (a saved choice is preselected), then "Open the menu". The landing page (`/:lang`) shows greeting, search and campaigns, then every section as a square photo card grouped by Breakfast, Quick Bites, Main Dishes (steak, chicken, pasta, noodles, pizza, pide), Salads, Desserts, Drinks (tea, Turkish coffee, hot coffee, hot chocolate, cold coffee) and Nargile. A card opens the one-page menu (`/:lang/menu#m-<section>`) at that section. The menu has section tabs under the sticky header on phones and tablets, and a side menu on wide screens. The header has search, a Home button and one language button that opens a list (instead of TR/EN/AR side by side). Old category links (`/:lang/menu/:group`) open the menu at that group.
**Consequences:** Category pages are gone. Returning visitors take one extra tap (the welcome page). Section jumps compute the offset from the visible sticky bars (`data-sticky-bar`).

## ADR-021: Thirteen groups in Ranim's order, group cards, soft drinks (10 Dec 2026)

**Context.** Ranim: burgers are not snacks; the landing had too many cards; sauces/extras must not come last; the menu is missing soft drinks (Coca-Cola, Sprite and others; not Mirinda).

**Decision.**

- Groups, in order: Breakfast, Starters & Snacks, Salads, Burgers, Wraps & Sandwiches, Chicken Dishes, Meat & Grill, Pasta & Noodles, Pizza & Pide, Desserts, Hot Drinks, Cold Drinks, Nargile. Old group links (`quick`, `mains`, `drinks`) redirect to the nearest new group.
- The landing shows one big square card per group (13 instead of 31). A card opens `/:lang/menu#g-<group>`.
- The phone tab bar lists groups, not sections, so every other group is one tap away. A group with one section hides the repeated section title (kept for screen readers).
- New `soft-drinks` section under Cold Drinks with Coca-Cola and Sprite, `source.photo: 'owner'` (reported by Ranim, not in the reference photos), `price: null` and a note to ask staff. No other soft drinks or prices until the restaurant gives the list.

**Consequences.** 189 items. Soft drink prices and the rest of the list are an open ask to the restaurant.

## ADR-022: Public deployment on Railway or Vercel (10 Dec 2026)

**Context.** Ranim approved the 13-group menu, merged it to main and asked to deploy it on Vercel or Railway and make a QR code.

**Decision.** Either host works from `main`. Vercel uses `vercel.json` (same build, clean URLs, the same headers). Railway uses a Docker service: Node 22 builds and prerenders the site and runs `check:dist`, then Caddy serves `dist/` with the headers from `public/_headers` (`deploy/railway/Caddyfile`), clean URLs (`/tr` → `tr.html`) and `404.html` for unknown paths. The site is public on a `*.up.railway.app` address; pages stay `noindex`. Prices are still transcribed and unconfirmed by the restaurant, and photos are labelled illustrative.

**Consequences.** Live on Vercel as the Vercel production URL. Since 10 Dec 2026 the Vercel project is connected to this repo (production branch `deploy/railway`), so every push there redeploys; the first manual CLI deploys were blocked by Vercel's commit-author check. On Railway, every push to `main` would redeploy. Rollback: redeploy an earlier deployment in Railway, or remove the service.

## ADR-023: Light and dark looks, chapter banners, clear sections (10 Dec 2026)

**Context.** Ranim felt the all-dark menu was flat: small sections (e.g. "Omlet, Yumurta & Menemen") went unnoticed and the big groups had nothing that caught the eye. She liked both a light, warm look and the dark one, and asked for a switch on the home page.

**Decision.**

- Light and warm is the default palette; the original black + red applies under `html[data-theme="dark"]`. A button next to the home greeting flips it and keeps the choice in `localStorage` (`bm.theme`). No inline script (strict CSP), so a dark-theme guest may see a brief light flash on first paint.
- Each group opens with a wide photo banner and its name (red band when no photo fits). Small sections get a clear header (light: red title on a red rule; dark: tinted strip with a red edge) and more space before them.
- The dish photo goes back to the end of the row (right in TR/EN, left in Arabic).
- axe runs on both looks.

## ADR-024: Food icons and watermark pattern (10 Dec 2026)

Ranim found the look too plain but did not want a new colour (olive, mustard and teal were rejected), nor frames, ticket stubs, gingham checks (too close to another chain's look), waves, hearts or ribbons. What stays, black + red only: a food line icon per group (phone tabs, side menu, banner badge), a faint tiled food-icon watermark (`public/pattern.svg`) behind the home greeting and the footer, a plain 3px red line under the header and a solid red rule under section names. The `--color-accent` tokens from the palette trial stay but default to the brand red.

## ADR-025: Admin panel with Supabase for menu changes (10 Dec 2026)

**Status:** Supabase chosen by Ranim, 10 Dec 2026. Building and storing data online is approved; going live still needs her go-ahead.

**Context.** Ranim wants the restaurant to manage the menu itself: add an item to a section (name, price, description, photo), change prices, mark an item "not available now", delete it, and run a discount that shows the old price crossed out, visible to guests only once the admin switches it on.

**Decision.**

- Admin changes are a separate layer (`MenuEdits`, `src/domain/edits.ts`) laid over the transcribed menu when it loads (`applyEdits`). The printed data stays untouched and reviewable; a deleted item can be restored.
- Storage goes through `EditsStore` (`src/data/editsStore.ts`). With `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` set, `SupabaseEditsStore` keeps one row per branch in Postgres and photos in a public bucket, over Supabase's HTTP APIs (no client library in the guest bundle). Without them the panel runs in demo mode (`LocalEditsStore`, password `demo`, this browser only), which protects nothing and says so on screen.
- Security comes from row-level security (`deploy/supabase/setup.sql`): guests may only read; only signed-in users listed in `public.admins` may update or upload. Sign-ups are switched off. Every record is re-checked in the browser (`parseEdits`) before it is shown.
- `/:lang/admin` is not linked from the guest menu. Admin-entered prices have `origin: 'admin'`. Added items have `source.photo: 'admin'`; missing EN/AR text falls back to Turkish and is flagged `translationNeedsReview`. Uploaded photos are resized to 800 px and re-encoded (drops GPS metadata) and count as restaurant-owned.
- Prerendered pages show the printed menu; changes apply right after the page loads. Item pages for added items render in the browser only.

**Consequences.** Online mode needs the CSP to allow the project's Supabase origin (`img-src`, `connect-src`). The admin edits menu data directly, so the "never invent prices" rule now applies to the restaurant's own entries, which are theirs to make.

## ADR-025: Four drink groups (10 Dec 2026)

Ranim split drinks into four top-level groups, in this order after Desserts: Soğuk İçecekler (fizzy drinks; juices can be added later), Soğuk Kahveler (iced coffees), Sıcak Kahveler (Turkish coffee and hot coffees) and Sıcak İçecekler (tea, hot chocolate and salep), then Nargile. 15 groups in total. The `cold-drinks` and `hot-drinks` ids are kept so old links still work; the new groups are `iced-coffees` and `hot-coffees`. Hot drinks get a tea-glass icon.

## ADR-027: Dishes pop up over the menu; watermark on the menu page (10 Dec 2026)

Ranim found that tapping a dish opened a new page, and going back dropped her at the wrong section. Tapping a dish now opens a popup (native `<dialog>`, `.dish-sheet`): the menu behind is blurred and a floating card rises up in the middle of the screen (Ranim picked this over two bottom-sheet looks), showing a bigger photo with its credit, the full description and the price. It closes with ×, Esc or a tap outside, and the guest is back exactly where they were. The URL never changes, so the back button has nothing to undo. Item pages (`/:lang/item/:id`) stay for shared and promotion links. The faint food-icon watermark (`.pattern`, ADR-024) now also covers the one-page menu, not only the home page.

## ADR-028: No photo label or credit on screen (10 Dec 2026)

Ranim asked to remove the "Temsili fotoğraf" label and the photo credits; she will tell the restaurant herself that the photos are samples. Photos now show without a caption everywhere (menu, popup, landing, welcome, promotions, item page). The data still marks stock photos `isExample: true` and keeps their credits and licences (docs/PHOTOS.md), so they can be swapped for the restaurant's own photos later. Unsplash's licence needs no credit. The Freepik free licence does, so the Soğuk İçecekler photo is credited in the footer. This replaces the on-photo label part of ADR-014/ADR-016.

## ADR-029: Fainter menu watermark and a ☰ categories list (10 Dec 2026)

Ranim found the watermark too strong on the menu page, where it sits behind the dish cards. The menu page now uses `.pattern-soft` (opacity 0.05 light, 0.08 dark); the home page keeps the stronger pattern. On phones and tablets a ☰ button at the start of the group tab bar opens a drawer listing all categories with their icons; tapping one closes the drawer and jumps there. Wide screens keep the side menu.

## ADR-030: Public portfolio demo with a fictional restaurant (12 Dec 2026)

**Context.** The restaurant this menu was first built for declined the project. Ranim wants to show the work publicly as a portfolio piece without legal risk to herself or to the restaurant.

**Decision.**

- The app is dressed as a fictional restaurant. Its name, wordmark tagline and author live in `src/brand.ts`; titles, the wordmark and the admin/photo credit read from there. Dishes that carried the old restaurant's name are renamed to neutral house names (`ev-usulu-lokum`, `ev-usulu-kebap`, `cup-ozel`, "Ev Naturel"). No address, phone, map link or opening hours are set.
- The header badge, welcome badge and info page say it is a concept demo; menu items, prices and offers are described as sample content. The footer reads "© 2026 Ranim Alyaseen. Concept demo; menu content is illustrative."
- Photo licences: the info page has a "Photos and licences" section (`#photos`, linked from every footer) listing every photo the menu shows with photographer, source link and licence link (`shownPhotos`, `src/lib/credits.ts`). This is required for the 99 CC BY 2.0 photos and corrects ADR-028, which assumed only the Freepik photo needed credit. Dish cards and popups still show no caption.
- The admin panel stays in demo mode on the public site (no `VITE_SUPABASE_ANON_KEY`): changes are saved in the visitor's own browser only and cannot alter what other visitors see. The menu is fully static, so it keeps working if a Supabase project is paused.
- Removed internal material: the transcription log (`docs/DATA-SOURCES.md`) and the static design prototypes (`design/prototypes/`). No reference photo of a printed menu was ever committed (checked across all branches' history on 12 Dec 2026).
- Sample content: every price was changed (raised by 8 to 24 %, rounded) and every printed description was rewritten as a short generic line in TR, EN and AR, so the menu no longer reproduces any real menu's text or prices. Hookah flavour lists no longer name tobacco brands' blends.
- The Cold Drinks cover is the Unsplash photo by Faris Mohammed again. The Freepik licence does not allow the image file to sit in a public repository, so that photo and its footer credit are removed.

**Consequences.** To change the restaurant name, edit `src/brand.ts` (the message files use `{name}`). The public copy of this repository keeps every commit, with the old restaurant name replaced in messages and files; this private repository stays unchanged as the original.

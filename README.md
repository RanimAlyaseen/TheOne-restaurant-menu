# Lokanta Sofra: a trilingual QR menu (portfolio demo)

A mobile-first digital menu in **Turkish, English and Arabic** for a café-restaurant, with a small admin panel. Designed and built by **Ranim Alyaseen**.

> **Concept demo.** Lokanta Sofra is a fictional restaurant. Dishes, prices and offers are sample content, and nothing can be ordered. Food photos are licensed stock photos, credited on the site's info page.

## The brief

A busy neighbourhood restaurant has a long printed menu (about 190 items in 27 sections), in Turkish only, with prices updated on handwritten stickers. Many guests read Arabic or English. The goal: a QR menu any guest can read in their own language within seconds, that staff can keep up to date without reprinting.

## What I built

- **Three languages, one tap.** Every page in TR, EN and AR, with full right-to-left layout for Arabic (logical CSS properties throughout) and fonts chosen per script.
- **A menu that reads like a menu.** Welcome screen with language choice, a landing page with one photo card per group, then a single scrolling menu with sticky group tabs (phones) or a side menu (desktop). Tapping a dish opens a floating card over the blurred menu, so guests never lose their place.
- **Search** that ignores Turkish accents and case (for example `kofte` finds "Köfte").
- **Light and dark themes**, a quiet food-icon watermark and group icons for a distinctive but calm look.
- **Admin panel** (`/tr/admin`): add items with photos, change prices, mark items sold out, switch on discounts, delete and restore items. In this public demo it runs in **demo mode**: password `demo`, and changes are saved only in your own browser, so no visitor can change what others see. The same panel can store changes in Supabase (Postgres with row-level security) for a real client.
- **Fast and static.** Every page is prerendered to HTML at build time, served from a CDN, with no backend needed to show the menu.

## How it's built

| Area          | Choice                                                                         |
| ------------- | ------------------------------------------------------------------------------ |
| UI            | React 19, React Router 7, Tailwind CSS 4, TypeScript (strict)                  |
| Build         | Vite 8, build-time prerendering of every route                                 |
| Data          | Typed menu data behind a `MenuRepository`; admin edits are a separate layer    |
| Optional sync | Supabase (Postgres + storage) with row-level security, no client SDK in bundle |
| Quality       | Vitest unit and integration tests, Playwright journeys with axe accessibility  |
| Security      | Strict Content Security Policy, no third-party scripts or fonts, no tracking   |
| Hosting       | Vercel (static)                                                                |

Design and architecture decisions are recorded as ADRs in [docs/DECISIONS.md](docs/DECISIONS.md).

## Run it locally

Requires Node.js 22 or later.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Command            | What it does                                                        |
| ------------------ | ------------------------------------------------------------------- |
| `npm run check`    | Type check, lint, format check, unit tests, build with prerendering |
| `npm test`         | Unit, component and integration tests (Vitest)                      |
| `npm run test:e2e` | Browser journeys, accessibility and responsive checks (Playwright)  |

First Playwright run: `npx playwright install chromium`.

## Project layout

```
src/
  brand.ts      the demo restaurant's name, tagline and author
  app/          router, layouts, data provider
  components/   shared UI (header, price tag, search box, icons)
  features/     welcome, menu, product, search, promotions, info, admin
  data/         menu data, photo assignments, repository, edit stores
  domain/       types
  i18n/         UI messages in tr/en/ar
  lib/          search, price, promotion, image, URL and credit helpers
e2e/            Playwright tests
docs/           requirements, architecture, design system, decisions, photo licences
```

## Photos and licences

Every photo is a stock photo used under its licence (Unsplash License, CC BY 2.0, CC0, public domain or the Freepik free licence). The full list with photographer, source and licence is on the site at **Info → Photos and licences** and in [docs/PHOTOS.md](docs/PHOTOS.md). Photos were cropped, resized and re-encoded. The photos are not covered by this repository's copyright.

## Copyright

© 2026 Ranim Alyaseen. All rights reserved for the code and design unless a licence file says otherwise. This is a concept demo; menu content is illustrative and does not describe any real restaurant.

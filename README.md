# TheOne: digital menu (concept preview)

A trilingual (Turkish, English, Arabic) digital menu for the TheOne branch in Demo, built by NemoTech as a **client-preview concept**. It is not affiliated with or approved by the restaurant, and it is **not deployed**.

- 187 menu items in 7 groups and 27 sections, transcribed from 15 photos of the printed menu (2026-12-08).
- Read-only: no ordering, cart, payment or accounts.
- Prices are **transcribed, not verified**. Sticker prices and hard-to-read prices are marked in the app.

## Quick start

Requires Node.js 22 or later.

```bash
npm install
npm run dev          # http://localhost:5173
```

Other commands:

| Command                 | What it does                                                                                       |
| ----------------------- | -------------------------------------------------------------------------------------------------- |
| `npm run check`         | Type check, lint, format check, unit tests, build                                                  |
| `npm test`              | Unit, component and integration tests (Vitest)                                                     |
| `npm run test:e2e`      | Browser journeys, accessibility and responsive tests (Playwright). Builds and serves on port 4173. |
| `npm run validate:data` | Menu data integrity tests only                                                                     |
| `npm run export:review` | Regenerates `docs/menu-verification.csv` for the restaurant to check prices and names              |
| `npm run audit`         | Dependency vulnerability check                                                                     |

First Playwright run: `npx playwright install chromium`. If the browser download is blocked, use an installed Chrome with `PW_CHROME_CHANNEL=chrome npm run test:e2e`.

## Project layout

```
src/
  app/          router, layouts, data provider
  components/   shared UI (header, price tag, search box, icons)
  features/     welcome, menu, product, search, promotions, info screens
  data/         menu data (categories, products, promotions, branch) and repository
  domain/       types
  i18n/         UI messages in tr/en/ar and language handling
  lib/          search, price, promotion, URL helpers
  styles/       Tailwind theme tokens
e2e/            Playwright tests
public/         _headers (security), robots.txt
deploy/         Cloudflare Pages + Access configuration (not applied)
docs/           all project documents
```

## Documents

| Document                                                              | Purpose                                              |
| --------------------------------------------------------------------- | ---------------------------------------------------- |
| [BRD](docs/BRD.md)                                                    | Business problem, goals, stakeholders, risks         |
| [PRD](docs/PRD.md)                                                    | Users, journeys, features, open questions            |
| [SRS](docs/SRS.md)                                                    | Requirement IDs and status                           |
| [ARCHITECTURE](docs/ARCHITECTURE.md)                                  | System context, containers, components, deployment   |
| [DATA-MODEL](docs/DATA-MODEL.md)                                      | Types and data rules                                 |
| [DATA-SOURCES](docs/DATA-SOURCES.md)                                  | Photo-by-photo transcription notes and uncertainties |
| [UX-STRATEGY](docs/UX-STRATEGY.md)                                    | Personas, navigation, two visual directions          |
| [DESIGN-SYSTEM](docs/DESIGN-SYSTEM.md)                                | Tokens, type, components                             |
| [SECURITY](docs/SECURITY.md)                                          | Threat model, headers, Release 2 requirements        |
| [TEST-PLAN](docs/TEST-PLAN.md) / [TEST-RESULTS](docs/TEST-RESULTS.md) | Strategy, traceability, latest results               |
| [ROADMAP](docs/ROADMAP.md)                                            | Milestones and approvals needed                      |
| [DECISIONS](docs/DECISIONS.md)                                        | Architecture decision records                        |

## Important rules

- Do not deploy publicly without approval from Ranim (NemoTech).
- The menu photos are internal reference material. They are not in git and must never be published.
- Never invent menu items, prices or promotions. Uncertain values stay marked as unverified.

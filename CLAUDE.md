# CLAUDE.md

Guidance for AI assistants working in this repository.

## Project

Trilingual (TR/EN/AR) read-only digital menu for TheOne. NemoTech client-preview concept, not approved by the restaurant. Stack: React 19, React Router 7, Vite 8, Tailwind 4, TypeScript strict, Vitest, Playwright + axe.

## Hard rules

- **No deployment** and no production backend without explicit approval from Ranim.
- **Never invent** products, prices or promotions. Descriptions come from the menu; only where it has none, a short generic line may go in `src/data/descriptions.ts` (ADR-018), with no weights, counts or house-specific ingredients. Every product needs `source` (photo ID). Uncertain prices use `confidence: 'low'`; sticker prices use `origin: 'handwritten-sticker'`. Nothing is `verified` until the restaurant confirms it.
- The reference photos (`reference/`, `WhatsApp*/`) are internal. Never commit them, copy them into `public/` or `src/`, or upload them anywhere.
- No official logo, restaurant photos or competitor images without written permission. Licensed stock photos only as labelled group-level examples that pass `imageProblems` (`src/lib/images.ts`, ADR-014) and that Ranim approved; never on a specific dish.
- Never report a test as passing without running it.
- `noindex` is not access control.
- Commits are authored by Ranim only: no `Co-Authored-By` or Claude trailers, no "Generated with Claude" lines.

## Conventions

- Data access only through `MenuRepository` (`src/data/repository.ts`).
- UI text lives in `src/i18n/messages/`. `tr.ts` is the source of truth; `en.ts` and `ar.ts` must have the same keys (a test enforces this).
- Use logical CSS properties (`ms-`, `me-`, `start`, `end`) so Arabic RTL works.
- Prices are integers in Turkish lira, formatted by `formatPrice`.
- No `dangerouslySetInnerHTML` (lint error). External links go through `safeExternalUrl`.
- Keep the CSP strict. Do not add third-party scripts, fonts or `data:` fonts (`assetsInlineLimit: 0`).

## Before you finish a change

```bash
npm run check        # typecheck, lint, format, unit tests, build (incl. prerender)
npm run test:e2e     # use PW_CHROME_CHANNEL=chrome if the browser download is blocked
```

If you change menu data, run `npm run export:review` and update the snapshot count in `src/data/menu.data.test.ts` only when the change is intended. Record significant decisions in `docs/DECISIONS.md`.

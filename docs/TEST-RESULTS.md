# Test results

**Run date:** 2026-12-08. **Environment:** Linux container, Node 22.23.5, Google Chrome (system install, used through `PW_CHROME_CHANNEL=chrome` because the Playwright browser download was blocked by the network proxy). Plan and traceability: [TEST-PLAN.md](TEST-PLAN.md).

Everything below was actually run. Items not run are listed as not run.

## Summary

| Check                                  | Command                                                   | Result                                                       |
| -------------------------------------- | --------------------------------------------------------- | ------------------------------------------------------------ |
| Type check                             | `tsc -b` (in `npm run check`)                             | Pass, 0 errors                                               |
| Lint                                   | `eslint .`                                                | Pass, 0 problems                                             |
| Formatting                             | `prettier --check .`                                      | Pass                                                         |
| Unit, component, integration, data     | `vitest run`                                              | **70 of 70 passed** in 10 files                              |
| Production build                       | `vite build`                                              | Pass. JS 425.9 KB (129.8 KB gzip), CSS 35.0 KB (7.2 KB gzip) |
| Browser e2e, accessibility, responsive | `playwright test` (mobile 375 px and desktop 1440 px)     | **39 passed, 0 failed, 9 skipped**                           |
| Dependency audit                       | `npm audit --omit=dev --audit-level=moderate`             | 0 vulnerabilities                                            |
| CSP behaviour                          | Local server sending the `_headers` CSP, Chrome, 6 routes | 0 CSP or console errors; all 3 font families loaded          |

The 9 skipped tests are intentional: the responsive suite loops over 7 viewport sizes itself, so it runs once (in the desktop project) instead of twice.

## Accessibility (axe-core, WCAG 2.0/2.1/2.2 A and AA rules)

No detectable violations on 8 pages: `/` (welcome), `/tr`, `/en/menu/breakfast`, `/ar/menu/drinks`, `/ar/item/karisik-izgara`, `/en/info`, `/en?q=zzz` (empty search) and `/en/nope` (404). Reduced-motion preference is respected.

Fixed during testing: label-in-name mismatch on the language links and wordmark, an invalid `dl` structure on the info page, and text overflow at 200 % text size.

Automated tools find only part of the accessibility issues. Manual screen-reader testing has **not** been done yet.

## Responsive

No horizontal overflow at 320×640, 375×812, 390×844, 844×390 (phone landscape), 768×1024, 1024×768 and 1440×900 on 5 pages (`/tr`, `/en/menu/breakfast`, `/ar/menu/mains`, `/ar/item/koy-kahvaltisi`, `/en/info`). Header controls are at least 40 × 40 px at 320 px. Pages remain usable at 200 % text size.

## Performance (Lighthouse, mobile, simulated slow 4G, local `vite preview`)

| Page                 | Performance | Accessibility | Best practices | LCP   | CLS   | TBT     |
| -------------------- | ----------- | ------------- | -------------- | ----- | ----- | ------- |
| `/en/menu/breakfast` | 95          | 100           | 100            | 2.7 s | 0.079 | 0–10 ms |
| `/tr`                | 95          | 100           | 100            | 2.7 s | 0.073 | 0–10 ms |
| `/ar`                | 92          | 100           | 100            | 3.0 s | 0.107 | 0–10 ms |

**Target missed:** LCP ≤ 2.5 s and, for Arabic, CLS ≤ 0.1. The cause is client-side rendering plus font loading. The planned fix is prerendering (ADR-009). These runs were made before ADR-012 (assets no longer inlined) and have not been repeated since; a re-run is planned. Lighthouse on a local server is an estimate, not field data.

## Bugs found and fixed by the tests

1. Arabic search normalisation turned the hamza into a space, so some words did not match. Fixed and covered by unit tests.
2. Tapping a section chip scrolled the whole page, which broke "back to the same place". Fixed; e2e now checks the exact scroll position.
3. Strict CSP blocked inlined Arabic font files. Fixed by ADR-012; re-checked in Chrome.

## Not run yet

- Firefox and Safari/WebKit.
- Real phones (iOS Safari, Android Chrome, Samsung Internet).
- VoiceOver and TalkBack.
- Usability sessions with guests.
- Header checks on a real host (nothing is deployed).
- The GitHub Actions workflow (`.github/workflows/ci.yml`) has not run, because there is no repository yet.

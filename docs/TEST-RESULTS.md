# Test results

**Latest run:** 2026-12-08, after the Milestone Review 01 corrections. **Environment:** Linux container, Node 22.23.5, Google Chrome (system install via `PW_CHROME_CHANNEL=chrome`, because the network blocks Playwright's browser downloads). Plan and traceability: [TEST-PLAN.md](TEST-PLAN.md).

Everything below was actually run. Anything not run is listed under "Not run".

## Summary

| Check                                                   | Command                                                             | Result                                                                                                                      |
| ------------------------------------------------------- | ------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| Type check                                              | `npm run typecheck`                                                 | Pass                                                                                                                        |
| Lint                                                    | `npm run lint`                                                      | Pass, 0 problems                                                                                                            |
| Formatting                                              | `npm run format:check`                                              | Pass                                                                                                                        |
| Unit, component, integration, data                      | `npm test`                                                          | **80 of 80 passed**, 11 files                                                                                               |
| Production build + prerender                            | `npm run build`                                                     | Pass. 589 pages prerendered. JS 430.2 KB (131.2 KB gzip)                                                                    |
| Production build guard                                  | `npm run check:dist`                                                | Pass. 616 files, 590 HTML pages, 5.3 MB; no photos, docs, source, maps or secrets; headers and `noindex` present            |
| Browser tests, Chrome (mobile 375 px + desktop 1440 px) | `npm run test:e2e`                                                  | **57 passed, 0 failed, 9 skipped**                                                                                          |
| Dependency audit                                        | `npm run audit`                                                     | 0 vulnerabilities                                                                                                           |
| CSP in a real browser                                   | Local server sending the `_headers` CSP, Chrome, 9 URLs incl. a 404 | 0 CSP errors, 0 hydration errors; all 3 font families load. The only console entry is the expected HTTP 404 for `/en/nope`  |
| GitHub Actions CI (Chromium, Firefox, WebKit)           | `.github/workflows/ci.yml`                                          | **Not run yet.** The workflow is pushed to PR 1, but GitHub shows no runs; Actions appears to be disabled on the repository |

The 9 skipped tests are intentional: the responsive suite loops over 7 viewport sizes itself, so it runs once instead of once per project.

## Performance (Lighthouse 13.7.0, mobile, simulated slow 4G, local `vite preview`, median of 3 runs)

| Page                 | Before LCP | After LCP  | Before CLS | After CLS | Before perf | After perf | After TBT |
| -------------------- | ---------- | ---------- | ---------- | --------- | ----------- | ---------- | --------- |
| `/tr`                | 2.55 s     | **0.75 s** | 0.073      | **0.000** | 96          | 100        | 14 ms     |
| `/en/menu/breakfast` | 2.70 s     | **0.76 s** | 0.079      | **0.000** | 95          | 100        | 26 ms     |
| `/ar`                | 3.01 s     | **0.75 s** | 0.107      | **0.000** | 92          | 100        | 52 ms     |
| `/ar/menu/breakfast` | 3.15 s     | **0.75 s** | 0.142      | **0.001** | 88          | 100        | 32 ms     |

"Before" was measured on the build after ADR-012 (fonts no longer inlined), so it already reflects the latest asset change. Accessibility and Best Practices scored 100 on every run.

**Cause and fix:**

- LCP: the HTML had no content until 130 KB gzip of JavaScript ran. Every route is now prerendered to static HTML (ADR-013).
- CLS: the Arabic and Latin web fonts swapped in after the first paint and moved the footer and the language switcher. Each language's first fonts are now preloaded, and the text arrives in the HTML.

**Targets met in the lab:** LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms. These are lab results on a local server with simulated throttling, not field data from real phones.

## Accessibility

**Automated (axe-core, WCAG 2.0/2.1/2.2 A and AA rules):** no detectable violations on 10 pages: `/`, `/tr`, `/en/menu/breakfast`, `/ar/menu/drinks`, `/ar/item/karisik-izgara`, `/en/info`, `/en?q=zzz`, `/en?q=burger`, `/ar?q=كفتة`, `/en/nope`.

**Scripted manual checks (Chrome):**

| Check                                            | Result                                                                                                                                                              |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Keyboard order on `/en`                          | Skip link → concept notice → home → search → TR/EN/AR → search box → 7 group tiles. Logical. Every stop shows a focus ring (the search box ring was missing; fixed) |
| Focus after navigation                           | **Defect found and fixed:** focus stayed on a link that no longer existed. It now moves to the page `<h1>` (locked by an e2e test)                                  |
| Headings                                         | One `h1` per page; sections are `h2` and items `h3`                                                                                                                 |
| Landmarks                                        | header, main and footer; navs labelled (language, menu groups, sections, breadcrumb)                                                                                |
| Language of parts                                | Turkish names inside other languages carry `lang="tr"`. **Defect fixed:** the Arabic breadcrumb label was in English                                                |
| 400 % zoom (320×256 CSS px)                      | No horizontal scrolling on 4 pages. **Defect fixed:** the sticky group and section bar covered 44 % of the screen; it is now static on short screens                |
| 200 % text, 320 to 1440 px widths, touch targets | Pass (responsive suite)                                                                                                                                             |
| Reduced motion                                   | Respected                                                                                                                                                           |

**Not done:** real screen readers (VoiceOver, TalkBack, NVDA). The checks above inspect the same accessibility tree, but they don't replace listening to it.

## Product-finding tasks

T1 to T6 in `e2e/finding.spec.ts` (search in TR, EN and AR; browse in Arabic; returning visitor; keyboard only) and the focus test all pass on mobile and desktop. Details: [UX-REVIEW.md](UX-REVIEW.md).

## Bugs found and fixed by testing

1. Arabic search normalisation turned the hamza into a space (Milestone 1).
2. Tapping a section chip scrolled the page and broke "back to the same place" (Milestone 1).
3. Strict CSP blocked inlined font files (ADR-012).
4. Hydration mismatch on `?q=` search URLs after prerendering. Search URLs are now rendered on the client.
5. The four accessibility defects listed above.

## Not run

- **Firefox and WebKit:** set up in CI, not yet run. The GitHub Actions run is the evidence, and it is required before release approval.
- Real phones (iOS Safari, Android Chrome, Samsung Internet).
- Screen readers.
- Usability sessions with guests.
- Headers and access control on a real host. Nothing is deployed; `scripts/verify-private-preview.sh` is ready for after an approved deployment.
- Field performance (Real User Monitoring).

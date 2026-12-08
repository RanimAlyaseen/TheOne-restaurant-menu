# Test plan

Results of the latest run: [TEST-RESULTS.md](TEST-RESULTS.md). Requirement IDs: [SRS.md](SRS.md).

## Strategy

| Layer                     | Tool                                                                                      | What it covers                                                                                                                     | Command                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------- |
| Static                    | TypeScript (strict, `noUncheckedIndexedAccess`), ESLint (jsx-a11y, react-hooks), Prettier | Type errors, a11y lint, banned APIs, formatting                                                                                    | `npm run typecheck`, `npm run lint`, `npm run format:check` |
| Data                      | Vitest                                                                                    | Every product has 3 languages, a source photo and a valid price or none; unique IDs; categories resolve; counts locked by snapshot | `npm run validate:data`                                     |
| Unit                      | Vitest                                                                                    | Search normalisation, price formatting, promotion dates, URL safety, locale storage, message completeness                          | `npm test`                                                  |
| Component and integration | Vitest + Testing Library (jsdom)                                                          | Price tag states, language switcher, search box, full app routing journeys and 404s                                                | `npm test`                                                  |
| End to end                | Playwright with system Chrome, mobile 375 px and desktop 1440 px                          | Real browser journeys, scroll restore, keyboard                                                                                    | `npm run test:e2e`                                          |
| Accessibility             | axe-core (WCAG 2.0, 2.1, 2.2 A and AA rules) in Playwright                                | 8 pages in TR, EN and AR; reduced motion                                                                                           | `npm run test:e2e`                                          |
| Responsive                | Playwright                                                                                | 7 viewport sizes from 320 to 1440 px on 5 pages, touch targets, 200 % text                                                         | `npm run test:e2e`                                          |
| Performance               | Lighthouse (mobile, simulated)                                                            | LCP, CLS, TBT, scores                                                                                                              | Manual, see TEST-RESULTS                                    |
| Security                  | `npm audit`, CSP check in Chrome, build artifact scan                                     | Vulnerabilities, header behaviour, leaks                                                                                           | `npm run audit` and manual                                  |
| Usability                 | Moderated sessions                                                                        | Real users finding items                                                                                                           | Planned, see UX-STRATEGY.md                                 |

CI sets `PW_ALL_BROWSERS=1`, which adds `firefox-desktop` and `webkit-iphone` (iPhone 13 emulation) projects to the two Chromium projects. In environments where Playwright cannot download its browser, set `PW_CHROME_CHANNEL=chrome` to use the installed Chrome.

## Traceability

| Requirement     | Tests                                                                                                                                                               |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| FR-01, FR-02    | `App.integration.test.tsx` (first visit, returning visitor); e2e "first visit … return visit"                                                                       |
| FR-03, FR-16    | `locale.test.ts` (`isLocale`); e2e "unknown routes show a friendly 404"                                                                                             |
| FR-04, FR-05    | `locale.test.ts` (`switchLocaleInPath`); `components.test.tsx` (switcher); e2e journey (EN → AR, `dir=rtl`)                                                         |
| FR-06, FR-07    | `menu.test.ts`; e2e journey (chip jumps to #eggs and the heading is in view)                                                                                        |
| FR-08           | `search.test.ts` (Turkish, Arabic and accent cases); e2e journey and "empty search result"                                                                          |
| FR-09 to FR-11  | `components.test.tsx` (PriceTag states); `price.test.ts`; e2e journey (item details)                                                                                |
| FR-12           | `promotions.test.ts` (inclusive dates); e2e "explores a promotion"                                                                                                  |
| FR-13, FR-14    | `App.integration.test.tsx` (review button stays disabled); `url.test.ts`; placeholders checked by the axe run on `/en/info`                                         |
| FR-15           | e2e "back from a product restores the list position"                                                                                                                |
| FR-20 to FR-22  | `menu.data.test.ts` (reconciled counts, image gate over the dataset); `images.test.ts`; `components.test.tsx` (MenuPhoto, search context); e2e `finding.spec.ts` T1 |
| Product finding | e2e `finding.spec.ts` T1 to T6 and the focus-after-navigation test                                                                                                  |
| NFR-12, NFR-13  | `npm run check:dist`; `scripts/verify-private-preview.sh` after an approved deployment                                                                              |
| FR-17           | Not testable as behaviour; covered by code review (no cart or payment code)                                                                                         |
| NFR-01          | `a11y.spec.ts`; e2e "keyboard: skip link"; ESLint jsx-a11y                                                                                                          |
| NFR-02, NFR-03  | Lighthouse runs; build output sizes                                                                                                                                 |
| NFR-04, NFR-05  | `responsive.spec.ts`                                                                                                                                                |
| NFR-06, NFR-07  | CSP Chrome check; build artifact scan                                                                                                                               |
| NFR-08          | `menu.data.test.ts`                                                                                                                                                 |
| NFR-09          | `index.html` meta and `_headers`, checked by review                                                                                                                 |
| NFR-11          | Not yet tested beyond Chrome (gap)                                                                                                                                  |

## Not yet covered (planned)

- Manual screen-reader passes: VoiceOver on iOS (Arabic and Turkish), TalkBack on Android.
- Real devices: an older Android phone on 4G, iPhone Safari.
- Firefox and WebKit engines (configured in CI; waiting for the first run).
- Moderated usability test with 5 to 8 guests per language.
- Headers on the real host after deployment (with approval).

# Software Requirements Specification (SRS), Release 1 preview

This is the authoritative list of requirement IDs. [PRD.md](PRD.md) explains the why, and [TEST-PLAN.md](TEST-PLAN.md) maps each ID to its tests. Status reflects the code on 2026-12-08.

Status key: **Met** (built and tested), **Partial** (built, with a known gap), **Blocked** (needs information or approval), **Deferred** (later release).

## Functional requirements

| ID    | Requirement                                                                                                                                  | Status  | Notes                                                             |
| ----- | -------------------------------------------------------------------------------------------------------------------------------------------- | ------- | ----------------------------------------------------------------- |
| FR-01 | First visit shows a welcome screen with three language choices (Türkçe, English, العربية), each written in its own language.                 | Met     |                                                                   |
| FR-02 | The chosen language is remembered on the device and the welcome screen is skipped on return.                                                 | Met     | localStorage key `bm.locale`; fails soft when storage is blocked. |
| FR-03 | The language is part of the URL (`/tr`, `/en`, `/ar`) so links can be shared. Unknown languages show a 404.                                  | Met     |                                                                   |
| FR-04 | The language can be changed from every screen without losing the current page.                                                               | Met     |                                                                   |
| FR-05 | Arabic renders right-to-left with an Arabic font; prices stay in Latin digits.                                                               | Met     | `dir="rtl"`, `ar-u-nu-latn`.                                      |
| FR-06 | The menu is grouped into 7 groups and 27 categories that mirror the printed menu.                                                            | Met     |                                                                   |
| FR-07 | Within a group, section chips jump to a category and highlight the section in view.                                                          | Met     |                                                                   |
| FR-08 | Search finds items by name in the active language and in the Turkish original, ignoring accents, Turkish letters and Arabic letter variants. | Met     |                                                                   |
| FR-09 | Each item shows its name, Turkish original, description where printed, and price.                                                            | Met     |                                                                   |
| FR-10 | An item page shows a "show your waiter" card with the Turkish name.                                                                          | Met     | Supports ordering in person without an ordering system.           |
| FR-11 | Prices that came from handwritten stickers, or were hard to read, are marked. Items without a price say "ask staff".                         | Met     |                                                                   |
| FR-12 | A promotion area exists and can show date-bounded promotions. The current promotion is clearly labelled as an example.                       | Met     | Example only; no real offer was invented.                         |
| FR-13 | An info screen shows address, phone, hours, Wi-Fi and directions.                                                                            | Blocked | Fields exist and show "to be confirmed"; no verified data yet.    |
| FR-14 | A Google review button links to the branch's review page.                                                                                    | Blocked | Button is disabled until a verified URL exists.                   |
| FR-15 | Back navigation returns to the same scroll position.                                                                                         | Met     |                                                                   |
| FR-16 | Unknown routes and unknown items show a helpful 404 in the current language.                                                                 | Met     |                                                                   |
| FR-17 | No ordering, cart, payment, accounts or reservations.                                                                                        | Met     | Out of scope by brief.                                            |
| FR-18 | Soft drinks section.                                                                                                                         | Blocked | No photo of that page was supplied.                               |
| FR-19 | Allergen information per item.                                                                                                               | Blocked | Not printed on the menu; a general "ask staff" note is shown.     |

## Non-functional requirements

| ID     | Requirement                        | Target                                                                            | Status                                                           |
| ------ | ---------------------------------- | --------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| NFR-01 | Accessibility                      | WCAG 2.2 AA; axe reports no violations; keyboard and screen reader usable         | Met for automated checks. Manual screen-reader test not yet run. |
| NFR-02 | Performance (mobile, simulated 4G) | LCP ≤ 2.5 s, CLS ≤ 0.1, TBT ≤ 200 ms                                              | Partial: LCP 2.7–3.0 s, CLS 0.073–0.107. See ADR-009.            |
| NFR-03 | Bundle size                        | JS ≤ 150 KB gzip                                                                  | Met: 129.8 KB gzip.                                              |
| NFR-04 | Responsive layout                  | No horizontal scroll from 320 px to 1440 px; 200 % text zoom works                | Met.                                                             |
| NFR-05 | Touch targets                      | ≥ 40 × 40 px for header controls at 320 px (WCAG 2.5.8 needs 24 px)               | Met.                                                             |
| NFR-06 | Security headers                   | Strict CSP with `'self'` only, nosniff, frame denial, referrer policy             | Met in `public/_headers`; verified locally, not on a host yet.   |
| NFR-07 | Privacy                            | No cookies, analytics or third-party requests; search stays on the device         | Met.                                                             |
| NFR-08 | Data integrity                     | Every product traces to a source photo; every price is valid or explicitly absent | Met by data tests.                                               |
| NFR-09 | Not indexed during preview         | `noindex` meta, `X-Robots-Tag` and `robots.txt`                                   | Met. This is not access control (see SECURITY.md).               |
| NFR-10 | Maintainability                    | Strict TypeScript, lint, format, unit and e2e tests in CI                         | Met locally; CI workflow added but not yet run on GitHub.        |
| NFR-11 | Browser support                    | Current Chrome, Safari iOS 16+, Samsung Internet, Firefox                         | Partial: tested in Chrome only.                                  |

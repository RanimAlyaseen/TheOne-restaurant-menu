# Business Requirements Document (BRD)

**Project:** NemoTech Project 001, TheOne digital menu. **Status:** client-preview concept, not commissioned, not affiliated with or endorsed by the restaurant.

## Business problem

The branch has a large printed menu (about 190 items across 27 sections) in Turkish only. Demo and the nearby areas have many Arabic-speaking and English-speaking visitors. Staff spend time translating, and guests struggle to find items or understand prices. Prices are updated with handwritten stickers, which are easy to misread.

## Objectives

1. Let a guest read the whole menu in Turkish, English or Arabic on their own phone within seconds of scanning a QR code.
2. Make it easier to order in person by showing the Turkish name to the waiter.
3. Give management one place to update prices and promotions instead of stickers (Release 2).
4. Give NemoTech a credible, well-documented demo to present to the restaurant.

## Stakeholders

| Stakeholder                     | Interest                                                                  |
| ------------------------------- | ------------------------------------------------------------------------- |
| Restaurant owner and management | Accurate prices, brand protection, fewer questions to staff, more reviews |
| Floor staff                     | Fewer translation requests, clear orders                                  |
| Guests (TR, AR, EN speakers)    | Quick, readable menu in their language                                    |
| NemoTech (Ranim)                | Win the project, deliver safely, reusable approach                        |

## Success measures (proposed, to be agreed with the restaurant)

- 80 % of guests in a usability test find a named item in under 30 seconds.
- Zero price disputes caused by the digital menu during the pilot.
- Menu updates published within one day of a price change (Release 2).
- More Google reviews after the review link is enabled (baseline to be measured).

## Scope

**In scope for Release 1:** read-only trilingual menu, search, categories, item details, example promotion, info screen, accessibility, documentation.

**Out of scope:** ordering, cart, payment, accounts, reservations, loyalty, delivery integrations, analytics.

## Constraints and assumptions

- The restaurant has not approved this work. Nothing is deployed publicly, and the official logo and photos are not used.
- All content comes from 15 photos of the printed menu dated 2026-12-08. They are internal reference material only.
- Prices may have changed. Every price is "transcribed, not verified" until the restaurant confirms it.
- Translations were written by NemoTech and need review by a native speaker, ideally with the kitchen.

## Risks

| Risk                              | Impact                            | Mitigation                                                                                               |
| --------------------------------- | --------------------------------- | -------------------------------------------------------------------------------------------------------- |
| A wrong price is shown to a guest | Dispute, loss of trust            | Clear "unconfirmed" labels; restaurant sign-off before launch; review sheet `docs/menu-verification.csv` |
| Brand use without permission      | Legal and relationship risk       | Text wordmark only; "concept" banner; no public deployment                                               |
| Menu goes out of date             | Wrong information                 | Release 2 admin with dated content                                                                       |
| Poor translation                  | Confusing or offensive item names | Native review of the 20 flagged items and the rest                                                       |

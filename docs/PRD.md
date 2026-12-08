# Product Requirements Document (PRD), Release 1 preview

Business context: [BRD.md](BRD.md). Requirement IDs: [SRS.md](SRS.md). Design reasoning: [UX-STRATEGY.md](UX-STRATEGY.md).

## Users

- **Arabic-speaking visitor** who reads little Turkish and wants to know what a dish is and what it costs.
- **Turkish regular** who wants to find one item fast.
- **English-speaking visitor** (tourist, student, business guest).
- **Staff member** who is shown the phone and needs the Turkish name.

## Core journeys

1. Scan the QR code, pick a language once, land on the menu (FR-01, FR-02).
2. Browse a group, jump between sections with chips (FR-06, FR-07).
3. Search for a dish by name in any of the three languages (FR-08).
4. Open an item and show the waiter the Turkish name (FR-09, FR-10).
5. Return to the list at the same place (FR-15).
6. Check the branch information (FR-13, blocked on data).

## Features and acceptance criteria

| Feature         | Acceptance criteria                                                                                                                | SRS            |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------- | -------------- |
| Language choice | Three choices in their own language; choice remembered; switch keeps the current page; Arabic is RTL                               | FR-01 to FR-05 |
| Menu browsing   | 7 groups, 27 sections; section chips scroll to the section and highlight it                                                        | FR-06, FR-07   |
| Search          | Matches regardless of accents, Turkish letters or Arabic letter variants; results show group and price; empty state offers a reset | FR-08          |
| Item details    | Name, Turkish original, description, price state, waiter card, source photo reference                                              | FR-09 to FR-11 |
| Promotion       | Shown only between its start and end dates; example clearly labelled                                                               | FR-12          |
| Info            | Placeholders until data is verified; review button disabled                                                                        | FR-13, FR-14   |

## Release plan

- **Release 1 (this preview):** static app, data in code, not deployed.
- **Release 2:** after the restaurant approves. Menu API and database, staff admin with sign-in, approved photos, custom domain, QR codes.
- **Release 3:** optional. Analytics with consent, seasonal menus, more branches.

## Open product questions for the restaurant

1. Are the transcribed prices current, and may they be shown publicly?
2. Can we get the soft-drinks page and any other pages that were not photographed?
3. Branch address, phone, hours, Wi-Fi and the Google review link.
4. Can we use the official logo and food photos?
5. Should prices include a service-charge note?

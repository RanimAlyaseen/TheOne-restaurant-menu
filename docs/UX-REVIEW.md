# UX review: Milestone Review 01

Review of the "Diner Ledger" direction against the original requirement for attractive, helpful food photography, and of real product-finding workflows. Screenshots: `screenshots/` in the review package (mobile 390 px, tablet 820 px, desktop 1440 px; TR, EN and Arabic RTL).

## What we keep

- **Typography-led layout.** Names, Turkish originals and prices stay readable at arm's length in a dim restaurant, in all three scripts.
- **Simplified navigation.** 7 groups instead of 27 printed sections, with section chips inside each group.
- **Every item readable without opening it.** Name, original name, description and price in the list.

## Product-finding tasks (tested, not assumed)

Each task is an automated browser test in `e2e/finding.spec.ts`, run on a mobile and a desktop viewport.

| #   | Guest and goal                                                    | Path                                                | Cost        | Result                                                                                                            |
| --- | ----------------------------------------------------------------- | --------------------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------- |
| T1  | Turkish guest wants the price of menemen                          | Type "menemen" in the search box on the home screen | Typing only | Pass. The first result shows the price and now says where it is on the menu (Kahvaltı · Omlet, Yumurta & Menemen) |
| T2  | Arabic guest wants a cheeseburger, browsing                       | Quick Bites → Burgers chip → Cheeseburger           | 3 taps      | Pass. RTL throughout; the item page shows "Cheese Burger" for the waiter                                          |
| T3  | English guest heard "Izgara Köfte", types without Turkish letters | Search "izgara kofte"                               | Typing only | Pass                                                                                                              |
| T4  | Arabic guest searches in Arabic                                   | Search "كفتة"                                       | Typing only | Pass                                                                                                              |
| T5  | Returning guest                                                   | Opens the QR link again                             | 0 taps      | Pass. Lands in English with the menu groups on screen                                                             |
| T6  | Keyboard-only guest wants a dessert price                         | Tab to Desserts, Enter                              | Keys only   | Pass                                                                                                              |
| T7  | Screen-reader guest after following a link                        | Any navigation                                      | –           | Pass after fix: focus now moves to the new page heading                                                           |

What the tests do not show: whether real guests understand the group names, notice the search box, or trust the "price updated by hand" label. That needs the moderated sessions in UX-STRATEGY.md (not yet run).

## Changes made, and why

| Change                                                                  | Problem seen                                                                                       | Rationale                                                                             |
| ----------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Menu groups now come **before** the promotion on the home screen        | On a 390 px phone the example promotion filled the first screen and pushed the menu below the fold | Finding food is the main job. The promotion stays on the page, after the menu         |
| Search results show **where the item sits** ("Quick Bites · Burgers")   | Results of "burger" or "menemen" mix sections with no context                                      | Tells guests which section to browse for similar items and tells staff what was meant |
| Items without a printed description say so and suggest asking staff     | 70 items showed an empty space under the price                                                     | Honest, and gives the guest a next step instead of a blank                            |
| Focus moves to the page heading after navigation                        | Screen reader users heard nothing after tapping a link                                             | Standard single-page-app pattern                                                      |
| Sticky section bar becomes static on very short screens (≤ 480 px tall) | At 400 % zoom it covered 44 % of the screen                                                        | Content stays visible when zoomed (WCAG 1.4.10 and 2.4.11)                            |
| Search box shows the standard focus ring                                | Only a subtle border change showed keyboard focus                                                  | Visible focus (WCAG 2.4.7)                                                            |
| Arabic breadcrumb label translated                                      | Screen readers read an English word on Arabic pages                                                | Correct language for assistive tech                                                   |

## Food photography: evaluation

| Place                  | Would photos help?                                                                                                               | Recommendation                                                                                                                                                         |
| ---------------------- | -------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home group tiles (7)   | **Yes.** Fast visual recognition of Breakfast, Desserts, Drinks, especially for guests who read little Turkish or English        | Use cover photos. Licensed **example** photos are acceptable here **only with a visible "Example photo" label** until the restaurant supplies its own                  |
| Product detail page    | **Yes**, for dishes where appearance drives choice (breakfast plates, burgers, steaks, desserts)                                 | **Only the restaurant's own photo of that dish.** A stock photo of "a burger" would misrepresent portion and plating, which is a trust and consumer-protection problem |
| List rows              | Small thumbnails help scanning for about 20 signature items; 187 thumbnails would slow the page and make the list harder to scan | Restaurant-owned photos only, for a short list of signature dishes                                                                                                     |
| Drinks, tea and coffee | Low value                                                                                                                        | No photos                                                                                                                                                              |

**Implemented:** the photo slots and the rules (ADR-014). `MenuImage` records licence, credit, source page and whether it is an example. `imageProblems()` refuses example photos on dishes, remote images (the CSP allows same-origin only), and uncredited or unlabelled stock. Photos have fixed dimensions, so they cannot cause layout shift, and they lazy-load below the fold. When no approved photo exists, the current typographic tile is shown, so nothing looks broken.

**Not done:** no photo files were added. The build environment cannot reach photo libraries, and choosing specific photos is a brand decision. To add them, Ranim (or the restaurant) approves up to 7 group photos. They are saved as WebP at 1200×675 under `public/images/groups/`, with credit and licence page recorded in `src/data/categories.ts`. The tests then check them automatically.

**The restaurant's own photos remain the goal.** A 1-hour shoot of about 20 signature dishes would add more than any stock image.

## Remaining UX risks

- Group names are NemoTech's grouping, not the printed menu's; validate with guests.
- The dark theme suits the restaurant's interior but has not been tested in daylight on a terrace.
- 70 items have no description, so guests unfamiliar with Turkish desserts (künefe, katmer, trileçe) get little help until the restaurant provides text.

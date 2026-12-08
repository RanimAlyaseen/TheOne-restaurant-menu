# Gate 3: what we take from the a familiar QR menu QR menu

Studied on a phone (390 × 844) on 8 Dec 2026. Patterns only; no code, branding or photos copied.

## What works there

- **The menu is the first screen.** The first dish is about 290 px from the top. There is no landing page or banner.
- **Two sticky rows:** a slim top bar and one row of category pills. The pills scroll sideways and follow your position.
- **Dish cards:** a dark card with rounded corners. Name (16 px bold) and a short grey description sit on the left, a 120 px photo on the right. Each card is about 146 px tall.
- **Every one of the 111 items has its own photo.** The photos are real and consistently shot.
- **Detail view:** a full-screen sheet with a big photo, the name and a close button.
- **Extras:** search opens as an overlay, there is a side list of all categories, and an ingredient filter.
- **Type:** one calm typeface throughout (Nunito Sans), with grey for the less important text.

## What we do better for TheOne

- **Prices are always visible.** a QR menu shows almost none on the cards; ours are red and bold on every card.
- **Turkish capitals are correct.** a QR menu's CSS capitals break Turkish letters ("BAşLANGıç"). We set the page language so İ, Ş and Ç come out right.
- **Language switch** is three visible buttons (TR, EN, ع) instead of a dropdown.
- **Arabic** runs fully right to left and uses Arabic typefaces.
- **Ordering help:** on English and Arabic pages the Turkish name shows under each dish and on a "Show your waiter" card.
- **Less header space:** a 56 px top bar instead of a 69 px logo bar plus a 100 px "QR Menu" title block. The first dish starts at 145 px.
- **Honest photos:** every stock photo is labelled illustrative. A dish without a fitting photo shows a text-only card, not a generic picture.
- **Photo credits** go on the dish detail screen, not on the list.

## Prototype screens (static HTML, not the app)

`home`, `category` (Breakfast), `categories-sheet`, `detail` (Kaşarlı Tost), `search` ("tost"), in TR, with AR and EN versions.
Build: `python3 design/prototypes/build.py <menu dump json>`, then `node design/prototypes/shoot.mjs <names>`.

| Screen at 390 × 844 | Top bars | First dish | Fully visible     |
| ------------------- | -------- | ---------- | ----------------- |
| Home (TR/AR)        | 57 px    | n/a        | 6 of 7 categories |
| Breakfast (TR)      | 111 px   | 145 px     | 5 dishes          |
| Breakfast (AR)      | 111 px   | 150 px     | 4 dishes          |
| Search "tost"       | 57 px    | 91 px      | 6 results         |

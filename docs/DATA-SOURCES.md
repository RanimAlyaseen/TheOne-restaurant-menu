# Data sources and extraction log

Authoritative record of where every menu value came from. Data model: [DATA-MODEL.md](DATA-MODEL.md).

## Source archive

| Item       | Value                                                                                                                           |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------- |
| Archive    | `WhatsApp Unknown 2026-12-08 at 6.53.12 PM` (found already extracted in the project folder, not as `reference/menu-photos.zip`) |
| Photos     | 15 JPEGs, 1536×2048 (two at 2048×1536, rotated 90°)                                                                             |
| Date taken | 8 December 2026                                                                                                                 |
| Use        | Internal reference only. Not copied into `public/`, not committed (see `.gitignore`).                                           |

## Photo index

IDs P01–P15 follow the timestamp order of the WhatsApp filenames.

| ID  | File (`WhatsApp Image 2026-12-08 at …`) | Printed sections                                                 | Notes                                                            |
| --- | --------------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------- |
| P01 | `6.49.38 PM.jpeg`                       | tost · panini & sandwich · başlangıç / starter (incl. 3 menemen) | Photographed sideways                                            |
| P02 | `6.49.39 PM.jpeg`                       | kahvaltı · omlet & yumurta · gözleme · pide                      | Sideways. Footer: "Menü içerisindeki tüm fiyatlar ₺ bazındadır." |
| P03 | `6.49.39 PM (1).jpeg`                   | noodle · makarna / pasta                                         |                                                                  |
| P04 | `6.49.39 PM (2).jpeg`                   | same page as P03                                                 | Duplicate shot, used to cross-check                              |
| P05 | `6.49.40 PM.jpeg`                       | salata / salad                                                   |                                                                  |
| P06 | `6.49.40 PM (1).jpeg`                   | pizza                                                            | Includes a decorative pizza-history text (not product data)      |
| P07 | `6.49.40 PM (2).jpeg`                   | same page as P06                                                 | Duplicate shot, used to cross-check                              |
| P08 | `6.49.40 PM (3).jpeg`                   | burger                                                           |                                                                  |
| P09 | `6.49.40 PM (4).jpeg`                   | kırmızı et / beef                                                | **Every price is a handwritten sticker**                         |
| P10 | `6.49.40 PM (5).jpeg`                   | tavuk / chicken                                                  |                                                                  |
| P11 | `6.49.40 PM (6).jpeg`                   | wrap · quesadilla · fajita                                       | 2 handwritten prices                                             |
| P12 | `6.49.41 PM.jpeg`                       | tatlı / dessert · meyve & dondurma                               | 18 handwritten dessert prices                                    |
| P13 | `6.49.41 PM (1).jpeg`                   | çay · sahlep · soğuk kahve                                       | 2 handwritten tea prices                                         |
| P14 | `6.49.41 PM (2).jpeg`                   | çekirdek kahveler · Türk kahvesi · sıcak çikolata                | 4 handwritten Turkish-coffee prices                              |
| P15 | `6.49.41 PM (3).jpeg`                   | nargile                                                          | Flavour list only, **no prices**                                 |

## Method

1. Each photo was rotated where needed, then cropped and contrast-enhanced section by section.
2. Every name, description and price was read visually from the enlarged crops (no OCR output was trusted on its own).
3. Duplicate shots (P04, P06/P07) were compared; values matched.
4. Values were entered in `src/data/products/*.ts` with the photo ID and printed section.
5. Automated integrity checks run in `src/data/menu.data.test.ts`.

## Result

| Measure                                     | Count                                                 |
| ------------------------------------------- | ----------------------------------------------------- |
| Products / entries                          | 187 (180 dishes and drinks, 7 nargile flavour groups) |
| Printed prices (high confidence)            | 140                                                   |
| Handwritten sticker prices, total           | **40** (39 medium confidence + 1 low confidence)      |
| of which digit unclear (low confidence)     | 1 (Bonfile Sarma: 1050 or 1070)                       |
| No price on the menu                        | 7 (nargile)                                           |
| EN/AR wording flagged for native review     | 20 items                                              |
| Verified by the restaurant                  | **0**. All 187 are `transcribed`.                     |
| Source photo IDs used                       | 13 of 15 (P04 and P07 are duplicate shots, see below) |
| Products with a printed Turkish description | 117; **70 have none** (see below)                     |

The full per-item checklist for the restaurant is [`menu-verification.csv`](menu-verification.csv) (regenerate with `npm run export:review`).

## Why only 13 of the 15 photo IDs appear in the CSV

P04 is a second photo of the same page as P03 (noodle and pasta), and P07 is a second photo of the same page as P06 (pizza). Each product records one primary source, the clearer shot (P03 and P06). P04 and P07 were used only to cross-check values; every price on those pages matched between the two shots. No page was skipped.

## Products without a Turkish description (70)

The printed menu gives only a name and price for these items. They are mostly cakes and desserts (P12), coffees and teas (P13, P14), toasts, gözleme, pide and starters (P01, P02). For these 70 items:

- No description was written or guessed in any language. The EN and AR fields are also empty.
- The app shows the name, the Turkish original and the price. The item page says the printed menu has no description and suggests asking staff.
- Descriptions can be added only from restaurant-supplied text, and then marked as such.

## Correction to the Milestone 1 report

The Milestone 1 report said "39 come from handwritten stickers". The correct figure is **40**: 39 stickers read with medium confidence plus the Bonfile Sarma sticker, which was counted separately as low confidence. The data and CSV were already correct; only the report wording was wrong.

## Known ambiguities and possible transcription issues

| Item                                         | Issue                                                          | Status in data                                              |
| -------------------------------------------- | -------------------------------------------------------------- | ----------------------------------------------------------- |
| Bonfile Sarma (P09)                          | Handwritten third digit: 1050 vs 1070                          | 1050, confidence `low`, shown with "*"                      |
| Cevizli Brownie (P12)                        | Handwritten last digit: 320 vs 329                             | 320, medium                                                 |
| Suffle, Ballı Marlenka (P12)                 | Sticker partly torn                                            | 325 / 300, medium                                           |
| The 5-in-the-font issue                      | The menu typeface draws "5" like "S" (e.g. "S95")              | Read as 5 everywhere (595, 530, 550…)                       |
| Tunna Sandwich vs Ton Balıklı Sandwich (P01) | Two tuna sandwiches, same price; may be a duplicate            | Both kept, note added                                       |
| Kavurmalı Yumurta (P02)                      | 40 g kavurma vs 70 g in the omelette                           | Kept as printed, note added                                 |
| Simit Kahvaltı (P02)                         | Same price (595) as larger breakfast plates                    | Kept as printed, note added                                 |
| Gurme Burger (P08)                           | Same price (475) as plain Hamburger                            | Kept as printed, note added                                 |
| Penne Chicken Pesto (P03)                    | "Pesto" in name but not in description                         | Kept as printed                                             |
| Ayvalık Tostu, Sigara Böreği, Nugget, Fondü  | Fillings/type not printed                                      | No invented description; EN/AR names flagged                |
| Spellings as printed                         | "Tunna", "Quessedilla", "Vegeterian", "Macchiatto", "Jalapone" | TR keeps printed name except obvious typos noted in `notes` |
| "Jibiar çeşitleri" (P15)                     | Heading with no items                                          | Not included as a product                                   |

## Gaps (not on the photographed menu)

- No soft drinks, water, juices or lemonade page was photographed. The app does not invent them. **Ask the branch whether a drinks page is missing.**
- No address, phone, opening hours, Google review link or social media.
- No allergen or dietary information anywhere.
- No real product photographs. Dishes are presented without images (see ADR-005).

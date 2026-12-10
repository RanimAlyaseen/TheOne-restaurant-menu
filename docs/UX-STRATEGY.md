# UX strategy

Guiding question: **how quickly and comfortably can a first-time customer find a dish they want?**

## Personas and what the design does for them

| Persona                    | Need                                                    | Design response                                                                                                                                   |
| -------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| A. Local Turkish customer  | Find a familiar dish fast                               | Turkish default, search that ignores ş/ğ/ı ("kofte" finds Köfte), 7 clear groups                                                                  |
| B. Arabic-speaking visitor | Understand unfamiliar Turkish dishes, order confidently | Full RTL UI, Arabic names and ingredient lists, Turkish original under each name, **"Show your waiter" card** with the Turkish name in large type |
| C. International (English) | Descriptions over names                                 | English names explain the dish ("Kavurma (slow-cooked diced beef)"), Turkish name shown below                                                     |
| D. In a hurry              | One item, now                                           | Search on the first screen, header search button everywhere, results update as they type                                                          |
| E. Older / less confident  | Readable, obvious                                       | 16–18 px body text, 44 px targets, labelled buttons, no gestures required, no pop-ups, one group per screen                                       |

## Journey

Scan QR → (first visit only) choose language → home: search, example promotion, 7 group tiles → group page: sticky group tabs + section chips → read dish rows (no tap needed) → optional detail with "Show your waiter" → order from staff.

Returning visitors land directly in their saved language. Switching language keeps the same page, query and section.

## Information architecture

The printed menu has ~30 sections over 15 pages (breakfast and starters mixed with menemen, pide printed on the breakfast page, etc.). The digital menu keeps every entry but regroups it:

| Group       | Categories (source section → digital)                                                                                                         |
| ----------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Breakfast   | Breakfast plates (kahvaltı) · Omelettes, eggs & menemen (omlet & yumurta + the 3 menemen printed under başlangıç) · Toasties (tost) · Gözleme |
| Main dishes | Steak & grill (kırmızı et) · Chicken (tavuk) · Pasta & mantı (makarna) · Noodles · Pizza · Pide (moved from the breakfast page)               |
| Quick bites | Starters (başlangıç) · Burgers · Panini & sandwiches · Wraps · Quesadillas · Fajitas                                                          |
| Salads      | Salads                                                                                                                                        |
| Desserts    | Cakes & sweets · Waffles & warm desserts · Ice cream · Fruit, nuts & cookies                                                                  |
| Drinks      | Tea · Turkish coffee · Hot coffee · Hot chocolate & salep · Cold coffee                                                                       |
| Hookah      | Flavour groups (no prices on the menu)                                                                                                        |

Changes from the brief's preliminary structure: menemen joins eggs (where customers look for it); pide sits with pizza (same intent: baked flatbread); Turkish coffee is its own category (high-traffic, distinct); salads stay a single group because there are only 7.

## Navigation pattern (researched choice)

Options considered: (1) one long scrolling page with all ~190 items and a sticky category bar; (2) category tiles → one group per page with sticky tabs and section chips; (3) accordions.

Chosen: **(2)**. A single long page makes the sticky bar carry 27 chips, too many to scan on a phone. Accordions hide prices and force taps. Option 2 gives one obvious first choice (7 tiles), then a short page with 1–6 sections, a visible current-group tab, current-section chip (scroll-spy) and one-tap switching between groups without returning home. Search bypasses navigation entirely.

## Two visual directions

**A. "Diner Ledger" (recommended, built).** Black-and-charcoal base, typography as the hero: a bold grotesque display face for names, warm cream text, prices aligned in a right-hand column like a ledger, red used only for the active tab underline, section markers and offers. Each dish is a full-width row readable without opening anything; on tablet and desktop rows flow into two columns.
_Strengths:_ fastest to scan and compare prices; works perfectly with **no food photos** (our reality until the restaurant approves photography); fits the printed menu's diner/retro character without copying its artwork; light and fast. _Trade-off:_ less "appetite appeal" than photos.

**B. "Photo Cards".** Visual grid of square food photos with name and price overlay; categories as photo carousels; detail sheet for descriptions.
_Strengths:_ very appetising when real photos exist. _Weaknesses now:_ we have no licensed photos of these dishes, and stock images would misrepresent the food; cards show fewer items per screen (≈4 vs ≈6 rows) and hide descriptions; heavier pages on mobile data.

**Recommendation:** ship A for the preview. The data model already supports approved images; when the restaurant provides photos, rows gain a 72 px thumbnail (an A+B hybrid) without changing navigation.

## Creative details that serve usability

- "Show your waiter" card: solves the real ordering moment for Arabic and English speakers without building ordering.
- Turkish original under every translated name, so customers can match what staff say.
- Welcome screen greets each language in its own language, so nobody has to read a language they don't know to choose.
- Language switcher is a visible 3-way control (TR / EN / ع) rather than a hidden dropdown.

## Usability testing

No sessions with real customers have been run yet. Hypotheses and tasks to test in Milestone 5 (target 5 participants: 2 Turkish, 2 Arabic, 1 English speaker, at least one aged 55+):

| Task                           | Success measure                     |
| ------------------------------ | ----------------------------------- |
| Find menemen                   | ≤ 15 s, no wrong group opened       |
| Find a chicken dish            | ≤ 15 s                              |
| Find a waffle                  | ≤ 15 s                              |
| Find a cold coffee             | ≤ 15 s                              |
| Find the cheapest drink        | Correct answer (Brewed tea, ₺50)    |
| Switch to Arabic               | ≤ 5 s, stays on same page           |
| Find the restaurant's location | Reaches Info page (address pending) |

Record success, time, extra taps, confusion and comments in TEST-RESULTS.md.

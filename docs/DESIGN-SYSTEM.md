# Design system

Tokens live in `src/styles/index.css` (`@theme`, Tailwind CSS 4). Use the token classes (`bg-ink`, `text-muted`, `border-line`, …), never raw hex values in components.

## Colour

| Token                   | Hex               | Use                                                                        | Contrast on ink      |
| ----------------------- | ----------------- | -------------------------------------------------------------------------- | -------------------- |
| `ink`                   | #131313           | Page background                                                            | —                    |
| `surface` / `surface-2` | #1d1d1d / #262626 | Cards, inputs, hover                                                       | —                    |
| `line`                  | #333333           | Borders, dividers                                                          | decorative           |
| `cream`                 | #F6F2ED           | Primary text, prices, selected pill                                        | 16.7:1               |
| `muted`                 | #BDBDBD           | Descriptions, secondary text                                               | 9.9:1                |
| `subtle`                | #9A9A9A           | Meta text (Turkish original, notes)                                        | 6.6:1                |
| `brand`                 | #C62828           | Fills only: concept bar, active tab underline, section marker, offer badge | 3.3:1 (not for text) |
| `brand-strong`          | #A91F1F           | Red text on cream (waiter card label)                                      | 6.5:1 on cream       |
| `brand-text`            | #FF6F61           | Red-family text and icons on dark                                          | 6.8:1                |
| `amber`                 | #F2B84B           | Focus ring, "example" and "unclear" markers                                | 10.4:1               |

White on `brand` = 5.6:1. Ratios computed with the WCAG 2.x formula. The suggested palette was kept; `brand-text` was added because #C62828 fails AA for text on black.

## Typography

| Role                              | Font                         | Notes                                                                       |
| --------------------------------- | ---------------------------- | --------------------------------------------------------------------------- |
| Display (names, headings, prices) | Bricolage Grotesque Variable | Self-hosted via Fontsource (OFL). Bold, slightly condensed, diner character |
| Body                              | Figtree Variable             | Highly legible at small sizes, full Turkish support                         |
| Arabic (all roles in RTL)         | IBM Plex Sans Arabic 400/700 | Self-hosted (OFL)                                                           |

Scale: product name 18 px semibold; description 15.2 px / 1.6; price 18 px bold tabular; section heading 24 px; page title 36–48 px. Base text never below 14 px except meta labels (12 px).

## Spacing, shape, motion

- 4 px grid (Tailwind spacing). Page gutter 16 px; content max width 1152 px (`max-w-6xl`); reading pages 672 px.
- Radius: cards 16 px, pills fully rounded. Minimal shadows (none by default).
- Motion: colour transitions only (150 ms). No animation libraries. `prefers-reduced-motion` disables transitions and smooth scrolling.

## Components

| Component        | File                                | Notes                                                                 |
| ---------------- | ----------------------------------- | --------------------------------------------------------------------- |
| AppShell         | `components/AppShell.tsx`           | Skip link, concept bar, header (wordmark, search, language)           |
| LanguageSwitcher | `components/LanguageSwitcher.tsx`   | 3 links, ≥40×44 px, `aria-current`, keeps path/query/hash             |
| SearchBox        | `components/SearchBox.tsx`          | `role=search`, labelled, clear button, Escape clears                  |
| PriceTag         | `components/PriceTag.tsx`           | Formatted ₺, "ask staff" fallback, low-confidence marker with SR text |
| ProductRow       | `features/product/ProductRow.tsx`   | Whole row is one link; Turkish original via `<bdi lang="tr">`         |
| GroupTiles       | `features/menu/GroupTiles.tsx`      | 1/2/3 columns by width                                                |
| PromoCard        | `features/promotions/PromoCard.tsx` | Always shows "Example" when `isExample`                               |
| Icon             | `components/Icon.tsx`               | 24 px single-stroke line icons, decorative by default                 |

## Responsive rules

| Width     | Layout                                                  |
| --------- | ------------------------------------------------------- |
| < 360 px  | Header hides the search shortcut (search stays on home) |
| < 420 px  | Group tiles 1 column; product rows full width           |
| ≥ 420 px  | Group tiles 2 columns                                   |
| ≥ 768 px  | Product rows in 2 columns per section                   |
| ≥ 1024 px | Group tiles 3 columns; content centred at 1152 px       |

## RTL

Logical properties only (`ps-`, `pe-`, `start-`, `end-`, `text-start`); directional icons flip with `rtl:rotate-180`; the Latin wordmark is isolated with `dir="ltr"`; Turkish names inside Arabic text use `<bdi>`.

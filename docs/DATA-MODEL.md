# Data model

Source of truth: `src/domain/types.ts`. This page explains intent; the code wins if they differ.

```mermaid
erDiagram
  RESTAURANT ||--o{ BRANCH : has
  BRANCH ||--o{ CATEGORY_GROUP : "menu of"
  CATEGORY_GROUP ||--o{ CATEGORY : contains
  CATEGORY ||--o{ PRODUCT : lists
  PRODUCT ||--o| PRICE : "priced by"
  PRODUCT ||--o| PRODUCT_IMAGE : "shown with"
  PRODUCT ||--|| SOURCE_REFERENCE : "traced to"
  BRANCH ||--o{ PROMOTION : runs
  PROMOTION }o--o{ PRODUCT : "applies to"
```

| Type              | Purpose                     | Notable fields                                                                                                                                     |
| ----------------- | --------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `LocalizedText`   | Any customer-facing text    | `{ tr, en, ar }`, all required. Turkish is the source and the runtime fallback                                                                     |
| `Branch`          | Branch facts                | `restaurantName`, localized `branchName`, `address`/`phone`/`mapsUrl`/`googleReviewUrl`/`openingHours` are `null` until confirmed                  |
| `CategoryGroup`   | Top-level navigation (7)    | `id`, `name`, `hint`, `icon`, `order`                                                                                                              |
| `Category`        | Section within a group (27) | `groupId`, `name`, optional shared serving `note`, `order`                                                                                         |
| `Product`         | A menu entry (187)          | Stable `id` (URL-safe slug), `categoryId`, `name`, `description?`, `price                                                                          | null`, `image?`, `availability`, `source`, `notes?`, `translationNeedsReview`, `allergens?` |
| `Price`           | One price                   | `amount` (whole TRY), `currency: 'TRY'`, `origin: printed                                                                                          | handwritten-sticker`, `confidence: high                                                     | medium | low`, `verification: transcribed | verified` |
| `ProductImage`    | Approved image              | `src`, localized `alt`, **required `rights`** reference                                                                                            |
| `SourceReference` | Traceability                | `photo` (P01–P15), printed `section`                                                                                                               |
| `Promotion`       | Campaign                    | `branchId`, localized `title`/`description`/`terms`, `productIds`, `startsOn`/`endsOn` (inclusive ISO dates, `null` = open), `active`, `isExample` |
| `MenuSnapshot`    | What the repository returns | `branch`, `groups`, `categories`, `products`, `promotions`, `sourceDate`                                                                           |

## Rules enforced by tests (`src/data/menu.data.test.ts`)

- Unique, URL-safe product IDs; every product's category and every category's group exist.
- Every locale string is non-empty; Arabic names contain Arabic script.
- Prices are positive whole numbers below 5,000 TRY or explicitly `null`; only nargile is unpriced.
- Nothing is marked `verified`; no allergens or images without approval.
- Every product points to one of P01–P15; promotions reference existing products and are examples.
- Branch contact details stay `null` until confirmed.

## Mapping to a future database (D1 / SQLite)

| Table                                                          | Columns (sketch)                                                                   |
| -------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `branches`                                                     | id, restaurant_id, slug, address, phone, maps_url, review_url                      |
| `categories`                                                   | id, branch_id, group_id, sort_order                                                |
| `products`                                                     | id, branch_id, category_id, availability, source_photo, source_section, updated_at |
| `product_translations`                                         | product_id, locale, name, description, needs_review                                |
| `prices`                                                       | product_id, amount_kurus, origin, confidence, verification, valid_from, set_by     |
| `promotions` / `promotion_translations` / `promotion_products` | as the TS type                                                                     |
| `audit_log`                                                    | actor, action, entity, before, after, at                                           |

Prices would be stored in kuruş (integer) to avoid rounding; history kept via `valid_from` for price-change audits.

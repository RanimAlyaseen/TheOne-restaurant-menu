/**
 * Exports the transcribed menu as a CSV checklist for the restaurant to verify
 * (docs/menu-verification.csv). Run: npm run export:review
 */
import { writeFileSync } from 'node:fs';
import { menuSnapshot } from '../src/data/menu';

const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
const header = [
  'id',
  'group',
  'category_tr',
  'name_tr',
  'description_tr',
  'price_try',
  'price_origin',
  'confidence',
  'source_photo',
  'source_section',
  'extraction_notes',
  'translation_needs_review',
  'restaurant_confirmed (Y/N)',
  'correction',
];
const rows = menuSnapshot.products.map((p) => {
  const cat = menuSnapshot.categories.find((c) => c.id === p.categoryId)!;
  return [
    p.id,
    cat.groupId,
    cat.name.tr,
    p.name.tr,
    p.description?.tr,
    p.price?.amount ?? '',
    p.price?.origin ?? 'not-listed',
    p.price?.confidence ?? '',
    p.source.photo,
    p.source.section,
    p.notes,
    p.translationNeedsReview ? 'yes' : 'no',
    '',
    '',
  ];
});
const csv = '﻿' + [header, ...rows].map((r) => r.map(esc).join(',')).join('\r\n') + '\r\n';
writeFileSync(process.argv[2] ?? 'docs/menu-verification.csv', csv);
console.log(`Wrote ${rows.length} rows`);

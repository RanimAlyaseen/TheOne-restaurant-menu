import type { AddedItem, ItemEdit, MenuEdits } from '../../domain/edits';

/** Parses a whole-lira price typed by the admin; null when it isn't one. */
export function parseLira(input: string): number | null {
  const s = input.trim().replace(/[₺\s.]/g, '');
  if (!/^\d{1,6}$/.test(s)) return null;
  const n = Number(s);
  return n > 0 ? n : null;
}

const stamp = (edits: MenuEdits): MenuEdits => ({ ...edits, updatedAt: new Date().toISOString() });

/** Changes one item's edit; an empty edit is removed so "undo" leaves no trace. */
export function withItemEdit(
  edits: MenuEdits,
  id: string,
  change: (current: ItemEdit) => ItemEdit,
): MenuEdits {
  const next = change({ ...edits.items[id] });
  const items = { ...edits.items };
  const clean = Object.fromEntries(
    Object.entries(next).filter(([, v]) => v !== undefined && v !== false),
  ) as ItemEdit;
  if (Object.keys(clean).length) items[id] = clean;
  else delete items[id];
  return stamp({ ...edits, items });
}

export function withAddedItem(edits: MenuEdits, item: AddedItem): MenuEdits {
  const exists = edits.added.some((a) => a.id === item.id);
  const added = exists
    ? edits.added.map((a) => (a.id === item.id ? item : a))
    : [...edits.added, item];
  return stamp({ ...edits, added });
}

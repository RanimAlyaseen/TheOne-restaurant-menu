import { useEffect, useId, useMemo, useState, type FormEvent } from 'react';
import { Link } from 'react-router';
import { useMenuState } from '../../app/menuContext';
import { DEMO_PASSWORD } from '../../data/editsStore';
import type { AddedItem, ItemEdit, MenuEdits } from '../../domain/edits';
import type { CategoryGroup, LocalizedText, MenuSnapshot, Product } from '../../domain/types';
import { useI18n } from '../../i18n/context';
import { applyEdits } from '../../lib/edits';
import { AddItemForm } from './AddItemForm';
import { ItemEditor, buttonClass, fieldClass, quietButtonClass } from './ItemEditor';
import { withAddedItem, withItemEdit } from './adminEdits';
import { BRAND_NAME } from '../../brand';

/**
 * Admin panel (ADR-025): sign in, pick a section, then change prices,
 * availability and discounts, delete items or add new ones. Not linked from
 * the guest menu.
 */
export function AdminPage() {
  const { editsStore } = useMenuState();
  const { t } = useI18n();
  const [signedIn, setSignedIn] = useState<boolean | null>(null);

  useEffect(() => {
    document.title = `${t('admin.title')} · ${BRAND_NAME}`;
    let cancelled = false;
    void editsStore.isSignedIn().then((ok) => {
      if (!cancelled) setSignedIn(ok);
    });
    return () => {
      cancelled = true;
    };
  }, [editsStore, t]);

  if (signedIn === null) {
    return (
      <p role="status" className="mx-auto max-w-3xl px-4 py-16 text-center text-muted">
        {t('loading')}
      </p>
    );
  }
  return signedIn ? (
    <AdminPanel onSignOut={() => void editsStore.signOut().then(() => setSignedIn(false))} />
  ) : (
    <SignIn onSignedIn={() => setSignedIn(true)} />
  );
}

function DemoNote() {
  const { editsStore } = useMenuState();
  const { t } = useI18n();
  if (editsStore.mode !== 'demo') return null;
  return (
    <p className="mt-3 border-s-4 border-amber bg-surface px-3 py-2 text-sm text-cream">
      {t('admin.demoNote')}
    </p>
  );
}

function SignIn({ onSignedIn }: { onSignedIn: () => void }) {
  const { editsStore } = useMenuState();
  const { t } = useI18n();
  const ids = useId();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const ok = await editsStore.signIn(email, password);
    if (ok) onSignedIn();
    else setError(true);
  };

  return (
    <div className="mx-auto max-w-sm px-4 py-10">
      <h1 className="font-display text-3xl font-bold">{t('admin.signIn.title')}</h1>
      <DemoNote />
      <form onSubmit={(e) => void submit(e)} className="mt-6 grid gap-4">
        <div>
          <label htmlFor={`${ids}-email`} className="text-sm text-muted">
            {t('admin.signIn.email')}
          </label>
          <input
            id={`${ids}-email`}
            type="email"
            autoComplete="username"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`mt-1 ${fieldClass}`}
          />
        </div>
        <div>
          <label htmlFor={`${ids}-password`} className="text-sm text-muted">
            {t('admin.signIn.password')}
          </label>
          <input
            id={`${ids}-password`}
            type="password"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`mt-1 ${fieldClass}`}
          />
          {editsStore.mode === 'demo' && (
            <p className="mt-1 text-xs text-subtle">
              {t('admin.signIn.demoHint', { password: DEMO_PASSWORD })}
            </p>
          )}
        </div>
        <p role="alert" className="text-sm text-brand-text empty:hidden">
          {error ? t('admin.signIn.error') : ''}
        </p>
        <button type="submit" className={buttonClass}>
          {t('admin.signIn.submit')}
        </button>
      </form>
    </div>
  );
}

function AdminPanel({ onSignOut }: { onSignOut: () => void }) {
  const { state, edits, editsStore } = useMenuState();
  const { locale, pick, t } = useI18n();
  const ids = useId();
  const base = state.status === 'ready' ? state.base : null;

  // Every section of the printed menu, in menu order (also empty ones).
  const sections = useMemo(() => (base ? listSections(base) : []), [base]);
  const [categoryId, setCategoryId] = useState('');
  const [form, setForm] = useState<{ editing?: AddedItem } | null>(null);
  const selected = sections.find((s) => s.id === categoryId) ?? sections[0];

  if (!base || !selected) {
    return (
      <p role="status" className="mx-auto max-w-3xl px-4 py-16 text-center text-muted">
        {t('loading')}
      </p>
    );
  }

  const save = async (next: MenuEdits) => {
    try {
      await editsStore.save(next);
      return true;
    } catch {
      return false;
    }
  };
  const change = (id: string) => (fn: (c: ItemEdit) => ItemEdit) =>
    save(withItemEdit(edits, id, fn));

  // Items of this section before their own edit, so the editor shows the printed price.
  const unedited = applyEdits(base, { ...edits, items: {} });
  const items = unedited.products.filter((p) => p.categoryId === selected.id);
  const live = items.filter((p) => !edits.items[p.id]?.deleted);
  const deleted = items.filter((p) => edits.items[p.id]?.deleted);
  const addedById = new Map(edits.added.map((a) => [a.id, a]));

  return (
    <div className="mx-auto max-w-3xl px-4 pt-6 pb-16">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl font-bold">{t('admin.title')}</h1>
        <div className="flex gap-2">
          <Link to={`/${locale}/menu`} className={`${quietButtonClass} content-center`}>
            {t('admin.viewMenu')}
          </Link>
          <button type="button" className={quietButtonClass} onClick={onSignOut}>
            {t('admin.signOut')}
          </button>
        </div>
      </div>
      <DemoNote />

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <label htmlFor={`${ids}-section`} className="text-sm text-muted">
            {t('admin.section')}
          </label>
          <select
            id={`${ids}-section`}
            value={selected.id}
            onChange={(e) => {
              setCategoryId(e.target.value);
              setForm(null);
            }}
            className={`mt-1 ${fieldClass}`}
          >
            {groupedSections(sections).map(([group, list]) => (
              <optgroup key={group.id} label={pick(group.name)}>
                {list.map((s) => (
                  <option key={s.id} value={s.id}>
                    {pick(s.name)}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        <button type="button" className={buttonClass} onClick={() => setForm({})}>
          + {t('admin.add')}
        </button>
      </div>

      {form && (
        <div className="mt-6">
          <AddItemForm
            key={form.editing?.id ?? 'new'}
            categoryId={selected.id}
            sectionName={pick(selected.name)}
            initial={form.editing}
            onCancel={() => setForm(null)}
            onSave={async (item) => {
              // Online, the photo goes to the photo store; the menu keeps its address.
              if (item.photo?.src.startsWith('data:') && editsStore.uploadPhoto) {
                try {
                  item = {
                    ...item,
                    photo: { ...item.photo, src: await editsStore.uploadPhoto(item.photo.src) },
                  };
                } catch {
                  return false;
                }
              }
              // Saving the form sets the price; drop an older quick price change.
              const cleared = withItemEdit(edits, item.id, (c) => ({ ...c, price: undefined }));
              const ok = await save(withAddedItem(cleared, item));
              if (ok) setForm(null);
              return ok;
            }}
          />
        </div>
      )}

      <ul className="mt-6 grid gap-3">
        {live.map((p) => (
          <ItemEditor
            key={p.id}
            product={p}
            edit={edits.items[p.id] ?? {}}
            isAdded={addedById.has(p.id)}
            onChange={change(p.id)}
            onEditDetails={() => {
              setForm({ editing: addedById.get(p.id) });
              window.scrollTo({ top: 0 });
            }}
          />
        ))}
      </ul>

      {deleted.length > 0 && (
        <section className="mt-8" aria-labelledby={`${ids}-deleted`}>
          <h2 id={`${ids}-deleted`} className="text-sm font-semibold text-muted">
            {t('admin.deleted')}
          </h2>
          <ul className="mt-2 grid gap-2">
            {deleted.map((p: Product) => (
              <li
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-2"
              >
                <span className="text-subtle line-through">{pick(p.name)}</span>
                <button
                  type="button"
                  className={quietButtonClass}
                  onClick={() => void change(p.id)((c) => ({ ...c, deleted: undefined }))}
                >
                  {t('admin.restore')}
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

interface SectionOption {
  id: string;
  name: LocalizedText;
  group: CategoryGroup;
}

/** Every section of the menu in guest-menu order, empty ones included. */
function listSections(menu: MenuSnapshot): SectionOption[] {
  return [...menu.groups]
    .sort((a, b) => a.order - b.order)
    .flatMap((group) =>
      menu.categories
        .filter((c) => c.groupId === group.id)
        .sort((a, b) => a.order - b.order)
        .map((c) => ({ id: c.id, name: c.name, group })),
    );
}

function groupedSections(sections: SectionOption[]): [CategoryGroup, SectionOption[]][] {
  const map = new Map<CategoryGroup, SectionOption[]>();
  for (const s of sections) map.set(s.group, [...(map.get(s.group) ?? []), s]);
  return [...map];
}

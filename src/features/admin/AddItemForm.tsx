import { useId, useState, type FormEvent } from 'react';
import type { AddedItem } from '../../domain/edits';
import { useI18n } from '../../i18n/context';
import { newAddedId } from '../../lib/edits';
import { preparePhoto } from '../../lib/photoUpload';
import { buttonClass, fieldClass, quietButtonClass } from './ItemEditor';
import { parseLira } from './adminEdits';

type Tri = { tr: string; en: string; ar: string };
const EMPTY: Tri = { tr: '', en: '', ar: '' };

/**
 * The "box" for a new item: name, price, description and photo. Only the
 * Turkish name and the price are required; empty English or Arabic fields
 * show the Turkish text.
 */
export function AddItemForm({
  categoryId,
  sectionName,
  initial,
  onSave,
  onCancel,
  preparePhotoFile = preparePhoto,
}: {
  categoryId: string;
  sectionName: string;
  /** Set when editing an item added earlier. */
  initial?: AddedItem;
  onSave: (item: AddedItem) => Promise<boolean>;
  onCancel: () => void;
  preparePhotoFile?: typeof preparePhoto;
}) {
  const { t } = useI18n();
  const ids = useId();
  const [name, setName] = useState<Tri>(initial?.name ?? EMPTY);
  const [description, setDescription] = useState<Tri>(initial?.description ?? EMPTY);
  const [price, setPrice] = useState(initial ? String(initial.price) : '');
  const [photo, setPhoto] = useState(initial?.photo);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const amount = parseLira(price);
    if (!name.tr.trim()) return setError(t('admin.nameRequired'));
    if (amount === null) return setError(t('admin.priceInvalid'));
    setBusy(true);
    const ok = await onSave({
      id: initial?.id ?? newAddedId(),
      categoryId,
      name: { tr: name.tr.trim(), en: name.en.trim(), ar: name.ar.trim() },
      description: {
        tr: description.tr.trim(),
        en: description.en.trim(),
        ar: description.ar.trim(),
      },
      price: amount,
      ...(photo && { photo }),
      addedAt: initial?.addedAt ?? new Date().toISOString(),
    });
    setBusy(false);
    if (!ok) setError(t('admin.saveFailed'));
  };

  const text = (key: 'nameTr' | 'nameEn' | 'nameAr', lang: keyof Tri, dir?: 'rtl') => (
    <div>
      <label htmlFor={`${ids}-${key}`} className="text-sm text-muted">
        {t(`admin.${key}`)}
      </label>
      <input
        id={`${ids}-${key}`}
        dir={dir}
        lang={lang}
        required={lang === 'tr'}
        maxLength={120}
        value={name[lang]}
        onChange={(e) => setName({ ...name, [lang]: e.target.value })}
        className={`mt-1 ${fieldClass}`}
      />
    </div>
  );

  const area = (key: 'descTr' | 'descEn' | 'descAr', lang: keyof Tri, dir?: 'rtl') => (
    <div>
      <label htmlFor={`${ids}-${key}`} className="text-sm text-muted">
        {t(`admin.${key}`)}
      </label>
      <textarea
        id={`${ids}-${key}`}
        dir={dir}
        lang={lang}
        rows={2}
        maxLength={400}
        value={description[lang]}
        onChange={(e) => setDescription({ ...description, [lang]: e.target.value })}
        className={`mt-1 py-2 ${fieldClass}`}
      />
    </div>
  );

  return (
    <form
      onSubmit={(e) => void submit(e)}
      noValidate
      className="rounded-2xl border border-cream/40 bg-surface p-4"
      aria-labelledby={`${ids}-title`}
      data-testid="add-item-form"
    >
      <h3 id={`${ids}-title`} className="font-display text-lg font-bold text-cream">
        {initial ? t('admin.edit') : t('admin.newItem', { section: sectionName })}
      </h3>
      <div className="mt-3 grid gap-3">
        {text('nameTr', 'tr')}
        <div>
          <label htmlFor={`${ids}-price`} className="text-sm text-muted">
            {t('admin.price')}
          </label>
          <input
            id={`${ids}-price`}
            inputMode="numeric"
            autoComplete="off"
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={`mt-1 max-w-40 ${fieldClass}`}
          />
        </div>
        {area('descTr', 'tr')}
        <div>
          <label htmlFor={`${ids}-photo`} className="text-sm text-muted">
            {t('admin.photo')}
          </label>
          {photo && (
            <div className="mt-1 flex items-center gap-3">
              <img
                src={photo.src}
                alt=""
                width={photo.width}
                height={photo.height}
                className="size-24 rounded-lg object-cover"
              />
              <button
                type="button"
                className={quietButtonClass}
                onClick={() => setPhoto(undefined)}
              >
                {t('admin.photoRemove')}
              </button>
            </div>
          )}
          <input
            id={`${ids}-photo`}
            type="file"
            accept="image/jpeg,image/png,image/webp"
            className="mt-1 block w-full text-sm text-muted file:me-3 file:min-h-11 file:rounded-lg file:border-0 file:bg-surface-2 file:px-4 file:text-cream"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setError(null);
              preparePhotoFile(file).then(setPhoto, () => setError(t('admin.photoFailed')));
            }}
          />
        </div>
        <details className="rounded-lg border border-line p-3">
          <summary className="min-h-8 cursor-pointer text-sm text-muted">EN · AR</summary>
          <div className="mt-3 grid gap-3">
            {text('nameEn', 'en')}
            {area('descEn', 'en')}
            {text('nameAr', 'ar', 'rtl')}
            {area('descAr', 'ar', 'rtl')}
          </div>
        </details>
      </div>
      <p role="status" className="mt-3 text-sm text-brand-text empty:hidden">
        {error}
      </p>
      <div className="mt-4 flex gap-2">
        <button type="submit" className={buttonClass} disabled={busy}>
          {t('admin.save')}
        </button>
        <button type="button" className={quietButtonClass} onClick={onCancel}>
          {t('admin.cancel')}
        </button>
      </div>
    </form>
  );
}

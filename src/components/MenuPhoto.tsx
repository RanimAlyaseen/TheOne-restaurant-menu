import type { MenuImage } from '../domain/types';
import { useI18n } from '../i18n/context';

/**
 * A rights-checked photo with reserved space (no layout shift) and, for
 * example photos, a visible "Example photo" label so guests are never misled.
 */
export function MenuPhoto({
  image,
  className = '',
  eager = false,
}: {
  image: MenuImage;
  className?: string;
  eager?: boolean;
}) {
  const { pick, t } = useI18n();
  return (
    <figure className={`relative overflow-hidden bg-surface-2 ${className}`}>
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={pick(image.alt)}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className="size-full object-cover"
      />
      {image.isExample && (
        <figcaption className="absolute start-2 top-2 rounded-full bg-ink/85 px-2 py-0.5 text-[0.7rem] font-semibold text-cream">
          {t('image.example')}
          <span className="sr-only">. {t('image.exampleNote')}</span>
        </figcaption>
      )}
    </figure>
  );
}

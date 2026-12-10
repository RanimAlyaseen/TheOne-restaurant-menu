import type { MenuImage } from '../domain/types';
import { useI18n } from '../i18n/context';
import { srcSetFor } from '../lib/images';

/**
 * A rights-checked photo with reserved space (no layout shift), AVIF/WebP
 * variants and, for stock photos, a visible "Illustrative photo" label so
 * guests are never misled about what they will be served.
 */
export function MenuPhoto({
  image,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  eager = false,
  label = 'full',
  labelAt = 'bottom',
  decorative = false,
}: {
  image: MenuImage;
  className?: string;
  imgClassName?: string;
  /** The `sizes` attribute: how wide the photo is shown. */
  sizes?: string;
  eager?: boolean;
  /** `full`: label and credit; `tag`: a small label only; `none`: icon-size thumbnails
   *  shown next to a labelled version of the same photo. */
  label?: 'full' | 'tag' | 'none';
  /** Where the label sits; use `top` when text or a band covers the photo's bottom. */
  labelAt?: 'top' | 'bottom';
  /** Inside a link named by nearby text: empty alt, label hidden from screen readers
   *  (still visible), so the link's name is just that text. */
  decorative?: boolean;
}) {
  const { pick, t } = useI18n();
  const avif = srcSetFor(image, 'avif');
  const webp = srcSetFor(image, 'webp');
  return (
    <figure
      // A figure takes its name from the figcaption, even a hidden one, so a
      // decorative photo drops the figure role too.
      role={decorative ? 'none' : undefined}
      className={`relative m-0 overflow-hidden bg-surface ${className}`}
    >
      <picture>
        {avif && <source type="image/avif" srcSet={avif} sizes={sizes} />}
        {webp && <source type="image/webp" srcSet={webp} sizes={sizes} />}
        <img
          src={image.src}
          width={image.width}
          height={image.height}
          alt={decorative ? '' : pick(image.alt)}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : undefined}
          decoding="async"
          className={`photo-grade size-full object-cover ${imgClassName}`}
        />
      </picture>
      {image.isExample &&
        label !== 'none' &&
        (label === 'tag' ? (
          <figcaption
            aria-hidden={decorative || undefined}
            className={`absolute start-1.5 ${labelAt === 'top' ? 'top-1.5' : 'bottom-1.5'} rounded-md bg-ink/80 px-1.5 py-0.5 text-[0.625rem] leading-tight font-semibold text-cream`}
          >
            {t('image.example')}
            {/* Freepik's free licence requires a visible credit next to the photo. */}
            {image.license === 'freepik' && ` · ${t('image.credit', { credit: image.credit })}`}
            <span className="sr-only">. {t('image.exampleNote')}</span>
          </figcaption>
        ) : (
          <figcaption
            className={`absolute start-0 ${labelAt === 'top' ? 'top-0' : 'bottom-0'} flex max-w-full items-stretch text-[0.6875rem] leading-tight`}
          >
            <span className="kicker shrink-0 bg-brand px-2 py-1 !text-[0.6875rem] !tracking-[0.04em] whitespace-nowrap text-white">
              {t('image.example')}
            </span>
            <span className="truncate bg-ink/80 px-2 py-1 text-cream">
              <span className="sr-only">{t('image.exampleNote')} </span>
              {t('image.credit', { credit: image.credit })}
              {image.licenseLabel && ` · ${image.licenseLabel}`}
            </span>
          </figcaption>
        ))}
    </figure>
  );
}

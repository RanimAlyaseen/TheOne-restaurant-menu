import type { MenuImage } from '../domain/types';
import { useI18n } from '../i18n/context';
import { srcSetFor } from '../lib/images';

/**
 * A rights-checked photo with reserved space (no layout shift) and AVIF/WebP
 * variants. No label or credit on the photo (Ranim, 10 Dec 2026, ADR-028):
 * she tells the restaurant the photos are samples; the one credit a licence
 * requires is in the footer.
 */
export function MenuPhoto({
  image,
  className = '',
  imgClassName = '',
  sizes = '100vw',
  eager = false,
  decorative = false,
}: {
  image: MenuImage;
  className?: string;
  imgClassName?: string;
  /** The `sizes` attribute: how wide the photo is shown. */
  sizes?: string;
  eager?: boolean;
  /** Inside a link named by nearby text: empty alt, so the link's name is just that text. */
  decorative?: boolean;
}) {
  const { pick } = useI18n();
  const avif = srcSetFor(image, 'avif');
  const webp = srcSetFor(image, 'webp');
  return (
    <figure
      // A decorative photo drops the figure role too.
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
    </figure>
  );
}

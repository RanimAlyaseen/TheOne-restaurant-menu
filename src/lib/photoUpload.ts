/**
 * Shrinks a photo chosen in the admin panel to at most `max` pixels on its
 * long side and re-encodes it (WebP, or JPEG where WebP encoding is missing).
 * Re-encoding also drops the file's metadata, such as GPS location.
 */
export async function preparePhoto(
  file: File,
  max = 800,
): Promise<{ src: string; width: number; height: number }> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('Unsupported image type');
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height));
  const width = Math.round(bitmap.width * scale);
  const height = Math.round(bitmap.height * scale);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas unavailable');
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  let src = canvas.toDataURL('image/webp', 0.8);
  if (!src.startsWith('data:image/webp')) src = canvas.toDataURL('image/jpeg', 0.8);
  return { src, width, height };
}

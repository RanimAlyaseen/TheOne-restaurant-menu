/**
 * Online storage for admin changes (ADR-022). Set at build time:
 *   VITE_SUPABASE_URL=https://<project>.supabase.co
 *   VITE_SUPABASE_ANON_KEY=<the project's public "anon" key>
 * The anon key is public by design; what it may do is limited by the
 * row-level security rules in deploy/supabase/setup.sql. Without these
 * variables the admin panel runs in demo mode.
 */
const url = (import.meta.env.VITE_SUPABASE_URL as string | undefined)?.replace(/\/+$/, '');
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const onlineConfig =
  url && anonKey && /^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url) ? { url, anonKey } : null;

export const PHOTO_BUCKET = 'menu-photos';

/** Public address prefix of uploaded photos, or null in demo mode. */
export const photoUrlPrefix = onlineConfig
  ? `${onlineConfig.url}/storage/v1/object/public/${PHOTO_BUCKET}/`
  : null;

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&');

/** True for a photo uploaded to this project's photo bucket. */
export function isUploadedPhotoUrl(src: string, prefix = photoUrlPrefix): boolean {
  return !!prefix && new RegExp(`^${escape(prefix)}[a-z0-9-]+\\.(webp|jpg)$`).test(src);
}

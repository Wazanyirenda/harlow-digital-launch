/**
 * Canonical public origin (no trailing slash).
 * Set `VITE_SITE_URL` in production (e.g. Vercel) so Open Graph / WhatsApp get absolute image URLs.
 */
export function getSiteOrigin(): string {
  const raw = import.meta.env.VITE_SITE_URL as string | undefined;
  if (raw && /^https?:\/\//i.test(raw.trim())) {
    return raw.trim().replace(/\/$/, "");
  }
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "https://harlow-digital.vercel.app";
}

/** Absolute URL for files served from `/public` (e.g. `logo-colored.png` → full URL). */
export function absolutePublicUrl(path: string): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${getSiteOrigin()}${p}`;
}

/**
 * Open Graph image URL. Crawlers require https absolute URLs — relative `/logo.png` fails.
 * Remote URLs pass through; relative paths are joined to the site origin.
 */
export function ogImageUrl(coverUrl: string | null | undefined): string {
  const fallback = `${absolutePublicUrl("/logo-black-preview.png")}?v=1`;
  if (coverUrl == null || String(coverUrl).trim() === "") return fallback;
  const u = String(coverUrl).trim();
  if (/^https?:\/\//i.test(u)) return u;
  const path = u.startsWith("/") ? u : `/${u}`;
  return `${getSiteOrigin()}${path}`;
}

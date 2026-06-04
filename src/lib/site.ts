// Tek doğruluk kaynağı: sitenin canonical domaini.
// Override için (örn. preview/staging) NEXT_PUBLIC_SITE_URL kullanılabilir.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://aedmypad.com"
).replace(/\/$/, "");

export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

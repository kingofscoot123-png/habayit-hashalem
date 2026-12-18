/** Canonical public URL Google should index for brand search. */
export const CANONICAL_SITE_URL = "https://hakshava-lanefesh.com";

export function getSiteUrl(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  return CANONICAL_SITE_URL;
}

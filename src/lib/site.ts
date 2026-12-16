/**
 * Site-wide constants.
 *
 * PRESENTATION MODE — set NEXT_PUBLIC_PRESENTATION_MODE=true (in Vercel:
 * Project → Settings → Environment Variables) and redeploy. Every "Draft",
 * "To confirm" and "in development" notice disappears from screen; the
 * CONFIRM comments stay in the source. Off by default, so local builds show
 * one discreet draft notice in the footer.
 *
 * The value is inlined at build time, so a change needs a redeploy.
 */
export const PRESENTATION_MODE = process.env.NEXT_PUBLIC_PRESENTATION_MODE === "true";

// CONFIRM: replace with the campaign's own domain once it is registered.
export const SITE_URL = "https://maa-08.vercel.app";

export const SITE_NAME = "Affey for Governor 2027";
export const HASHTAG = "#Affey2027";

/** The six constituencies, in the order the six rays fan from left to right. */
export const CONSTITUENCY_ORDER = [
  "wajir-west",
  "eldas",
  "wajir-north",
  "tarbaj",
  "wajir-east",
  "wajir-south",
] as const;

/**
 * Strips the builder's inline placeholder markers ("[DRAFT …]", "[TBC] …",
 * "[RASIMU …]") from copy. In presentation mode a string that is nothing
 * but a marker renders as empty, so callers can hide it.
 */
export function cleanCopy(text: string): string {
  if (!PRESENTATION_MODE) return text;
  const stripped = text.replace(/^\s*\[[^\]]*\]\s*/, "");
  // A "[TBC] Confirm …" line is an instruction to the campaign, not copy.
  if (/^\s*\[TBC/i.test(text)) return "";
  return stripped;
}

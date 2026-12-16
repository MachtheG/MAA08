/**
 * Photographs used on the site, in natural colour (no tints).
 *
 * - Wajir town: Wikimedia Commons, CC BY-SA 4.0 — credit shown in the
 *   footer and caption (see public/images/wajir/CREDITS.md).
 * - Candidate photos: supplied with the repo.
 *   CONFIRM: rights clearance and higher-resolution originals; most are
 *   under 50 KB and soften when shown large.
 */
export const wajirImages = {
  rooftops: {
    src: "/images/wajir/town-rooftops.jpg",
    alt: "Rooftops and the main street of Wajir town.",
    credit: "Ahmed Abdi Muhumed, CC BY-SA 4.0, via Wikimedia Commons",
  },
} as const;

export const candidatePhotos = {
  youth: { src: "/images/MohamedA04.jpeg", alt: "Mohamed Abdi Affey with young people in Wajir County." },
  diplomacy: { src: "/images/MohamedA06.jpeg", alt: "Mohamed Abdi Affey at an official meeting." },
} as const;

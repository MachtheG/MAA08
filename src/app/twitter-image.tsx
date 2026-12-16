import OpengraphImage from "./opengraph-image";

export const alt = "AFFEY — For Governor · Wajir County · 2027. A New Dawn for Wajir.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** The Twitter card is the same white 1200 × 630 card as the OG image. */
export default function TwitterImage() {
  return OpengraphImage();
}

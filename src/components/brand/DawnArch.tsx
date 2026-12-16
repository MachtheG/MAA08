import Image from "next/image";
import { SunMark } from "./SunMark";

/**
 * "Behind every portrait, the same dawn sky." An arch (a rectangle with a
 * fully rounded top) filled with the dawn gradient, the portrait
 * bottom-aligned inside it, and an optional faint sun behind the head.
 */
export const PORTRAIT = {
  /* CONFIRM: replace with high-res transparent cut-out. The brand kit PDF
     holds one flattened image, so this is the kit's own arch portrait
     (dawn sky baked in, 1374 × 2106) cropped from it at full resolution. */
  src: "/images/affey-portrait.webp",
  width: 1374,
  height: 2106,
} as const;

export function DawnArch({
  alt,
  priority = false,
  sizes = "(min-width: 1024px) 40vw, 90vw",
  sun = false,
  className = "",
}: {
  alt: string;
  priority?: boolean;
  sizes?: string;
  /** Faint sun mark behind the head, at 9% opacity. Off by default: the kit's arch is plain dawn sky. */
  sun?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden rounded-t-full bg-dawn ${className}`}
      style={{ aspectRatio: `${PORTRAIT.width} / ${PORTRAIT.height}` }}
    >
      <Image
        src={PORTRAIT.src}
        alt={alt}
        fill
        priority={priority}
        fetchPriority={priority ? "high" : undefined}
        quality={80}
        sizes={sizes}
        className="object-cover object-bottom"
      />
      {sun && (
        <SunMark
          size="62%"
          color="var(--first-light)"
          className="pointer-events-none absolute left-1/2 top-[14%] h-auto -translate-x-1/2 opacity-[0.09]"
        />
      )}
    </div>
  );
}

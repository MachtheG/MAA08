import type { CSSProperties } from "react";
import { CONSTITUENCY_ORDER } from "@/lib/site";

/**
 * "Six rays, one county." A half sun on a horizon bar, with six tapered
 * rays fanned evenly above it — one for each constituency of Wajir.
 *
 * Geometry lives in a 120 × 64 box. The rays fan from 162° (far left) to
 * 18° (far right) in 28° steps, measured from the horizon.
 */
export const SUN = {
  w: 120,
  h: 64,
  cx: 60,
  cy: 52,
  disc: 21,
  rayInner: 28,
  rayOuter: 44,
} as const;

export const RAY_ANGLES = [162, 134, 106, 74, 46, 18] as const;

/** A ray pointing straight up from the sun's centre: a uniform bar, round at both ends (as drawn in the kit). */
const RAY_PATH = `M -3 ${-SUN.rayInner - 3} L -3 ${-SUN.rayOuter + 3} A 3 3 0 0 1 3 ${-SUN.rayOuter + 3} L 3 ${-SUN.rayInner - 3} A 3 3 0 0 1 -3 ${-SUN.rayInner - 3} Z`;

/** The ray's tip position for angle θ (used to place labels). */
export function rayTip(angle: number, extra = 0) {
  const r = SUN.rayOuter + extra;
  const rad = (angle * Math.PI) / 180;
  return { x: SUN.cx + r * Math.cos(rad), y: SUN.cy - r * Math.sin(rad) };
}

export function rayTransform(angle: number) {
  return `translate(${SUN.cx} ${SUN.cy}) rotate(${90 - angle})`;
}

export { RAY_PATH };

export function SunMark({
  size = 120,
  color = "var(--first-light)",
  barColor,
  title,
  rise = false,
  className = "",
  style,
}: {
  /** Rendered width in px; height follows the 120 × 64 proportion. */
  size?: number | string;
  /** Disc and rays. First Light on the dawn sky; navy or gold on white. */
  color?: string;
  /** Horizon bar; defaults to the same colour as the sun. */
  barColor?: string;
  /** Accessible name. Omit when the mark is decorative. */
  title?: string;
  /** Play the "sun rises" entrance once (respects reduced motion). */
  rise?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <svg
      viewBox={`0 0 ${SUN.w} ${SUN.h}`}
      width={size}
      height={typeof size === "number" ? (size * SUN.h) / SUN.w : undefined}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`${rise ? "sun-rise" : ""} overflow-visible ${className}`}
      style={style}
    >
      <g fill={color}>
        {RAY_ANGLES.map((a, i) => (
          <g key={a} transform={rayTransform(a)}>
            <path
              className="sun-ray"
              data-constituency={CONSTITUENCY_ORDER[i]}
              style={{ "--ray-i": i } as CSSProperties}
              d={RAY_PATH}
            />
          </g>
        ))}
        <path className="sun-disc" d={`M ${SUN.cx - SUN.disc} ${SUN.cy} A ${SUN.disc} ${SUN.disc} 0 0 1 ${SUN.cx + SUN.disc} ${SUN.cy} Z`} />
      </g>
      <rect x="4" y={SUN.cy + 2} width="112" height="6" rx="3" fill={barColor ?? color} />
    </svg>
  );
}

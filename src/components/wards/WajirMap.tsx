"use client";

/**
 * Wajir County, traced from the county constituency map supplied by the
 * campaign (public/images/wajirc.jpeg). Coordinates live in the reference
 * image space (360 × 545). Boundaries are indicative, not survey-grade.
 * CONFIRM: check against official IEBC shapefiles before publishing.
 */
const MAP_W = 360;
const MAP_H = 545;

type Region = {
  /** Polygon path in the 360 × 545 reference space. */
  d: string;
  /** Label anchor (visual centroid). */
  cx: number;
  cy: number;
  /**
   * Break the label across two lines. Wajir East is a narrow eastern spur —
   * a single line ("Wajir Mashariki" in Kiswahili) spills past its border.
   */
  stack?: boolean;
};

const regions: Record<string, Region> = {
  "wajir-north": {
    d: "M150,8 L193,80 L218,133 L152,156 L85,145 L24,152 L33,138 L40,110 L52,82 L68,58 L88,38 L118,18 Z",
    cx: 118,
    cy: 95,
  },
  eldas: {
    d: "M24,152 L85,145 L152,156 L158,215 L28,222 L23,190 Z",
    cx: 88,
    cy: 186,
  },
  "wajir-west": {
    d: "M28,222 L158,215 L180,283 L90,318 L72,298 L45,275 L33,250 Z",
    cx: 105,
    cy: 262,
  },
  tarbaj: {
    d: "M152,156 L218,133 L275,180 L252,280 L180,283 L158,215 Z",
    cx: 208,
    cy: 212,
  },
  "wajir-east": {
    d: "M275,180 L338,236 L330,265 L320,295 L252,280 Z",
    cx: 297,
    cy: 228,
    stack: true,
  },
  "wajir-south": {
    d: "M180,283 L252,280 L320,295 L315,360 L308,405 L298,445 L285,475 L262,505 L235,530 L205,512 L180,478 L150,440 L125,398 L105,355 L90,318 Z",
    cx: 215,
    cy: 392,
  },
};

/** County HQ — Wajir town, in Wajir East. */
const HQ = { x: 294, y: 262 };

/** Splits a label at its last space, so the longer word lands on line two. */
function splitLabel(name: string): string[] {
  const i = name.lastIndexOf(" ");
  return i === -1 ? [name] : [name.slice(0, i), name.slice(i + 1)];
}

export function WajirMap({
  names,
  selected,
  onSelect,
  label,
  hqLabel,
}: {
  names: Record<string, string>;
  selected: string;
  onSelect: (id: string) => void;
  label: string;
  hqLabel: string;
}) {
  return (
    <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="mx-auto h-auto w-full max-w-[22rem]" role="group" aria-label={label}>
      {Object.entries(regions).map(([id, r]) => {
        const on = id === selected;
        return (
          <path
            key={id}
            d={r.d}
            tabIndex={0}
            role="button"
            aria-pressed={on}
            aria-label={names[id] ?? id}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelect(id);
              }
            }}
            className={`cursor-pointer outline-none transition-colors duration-200 focus-visible:stroke-plum ${
              on ? "fill-navy stroke-paper" : "fill-paper stroke-field hover:fill-first-light"
            }`}
            strokeWidth={on ? 2.5 : 1.25}
            strokeLinejoin="round"
          />
        );
      })}
      {Object.entries(regions).map(([id, r]) => {
        const on = id === selected;
        const lines = r.stack ? splitLabel(names[id] ?? id) : [names[id] ?? id];
        const startY = r.cy - ((lines.length - 1) * 14) / 2;
        return (
          <text
            key={`${id}-label`}
            x={r.cx}
            y={startY}
            textAnchor="middle"
            dominantBaseline="middle"
            className={`pointer-events-none select-none font-sans text-[13px] font-semibold ${on ? "fill-white" : "fill-ink"}`}
          >
            {lines.map((line, i) => (
              <tspan key={line} x={r.cx} dy={i === 0 ? 0 : 14}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
      <g className="pointer-events-none">
        <title>{hqLabel}</title>
        <circle cx={HQ.x} cy={HQ.y} r={5} className="fill-sunrise stroke-paper" strokeWidth={2} />
      </g>
    </svg>
  );
}

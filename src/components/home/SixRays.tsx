"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { useContent } from "@/content/useContent";
import { CONSTITUENCY_ORDER } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Kicker } from "@/components/ui/SectionHead";
import { RAY_ANGLES, RAY_PATH, SUN, rayTip, rayTransform } from "@/components/brand/SunMark";

/**
 * "Six rays, one county." The brand idea as the site's signature section:
 * the sun mark at large size with each ray labelled with its constituency.
 * Hovering or focusing a ray — or a chip, on phones — highlights it; each
 * links to that constituency on the constituencies page.
 */
export function SixRays() {
  const { t } = useLanguage();
  const { constituencies } = useContent();
  const [active, setActive] = useState<string | null>(null);
  const d = t.dawn.rays;
  const nameOf = (id: string) => constituencies.find((c) => c.id === id)?.name ?? id;

  return (
    <section aria-labelledby="six-rays-title" className="bg-mist py-section">
      <Container>
        <div className="flex flex-col items-center text-center">
          <Kicker>{d.kicker}</Kicker>
          <h2 id="six-rays-title" data-reveal className="mt-5 text-h2">
            {d.title}
          </h2>
          <p data-reveal className="mt-4 text-lead text-muted">
            {d.body}
          </p>
        </div>

        <div data-reveal className="mx-auto mt-12 max-w-[56rem]">
          <svg
            viewBox="-22 -2 164 66"
            className="h-auto w-full overflow-visible"
            role="group"
            aria-label={`${d.title} ${d.hint}`}
            onMouseLeave={() => setActive(null)}
          >
            {RAY_ANGLES.map((angle, i) => {
              const id = CONSTITUENCY_ORDER[i];
              const on = active === id;
              const tip = rayTip(angle, 6);
              const anchor = angle > 120 ? "end" : angle < 60 ? "start" : "middle";
              return (
                <Link
                  key={id}
                  href={`/wards#${id}`}
                  aria-label={`${d.visit} ${nameOf(id)}`}
                  onMouseEnter={() => setActive(id)}
                  onFocus={() => setActive(id)}
                  onBlur={() => setActive(null)}
                  className="group outline-none"
                >
                  {/* Generous invisible hit area along the ray. */}
                  <g transform={rayTransform(angle)}>
                    <rect x="-9" y={-SUN.rayOuter - 6} width="18" height={SUN.rayOuter - SUN.rayInner + 12} fill="transparent" />
                    <path
                      d={RAY_PATH}
                      data-constituency={id}
                      className={`transition-[fill,transform] duration-200 ease-(--ease-out-quart) ${on ? "fill-sunrise" : "fill-navy"}`}
                      style={{ transformBox: "fill-box", transformOrigin: "50% 100%", transform: on ? "scale(1.08)" : undefined } as CSSProperties}
                    />
                  </g>
                  <text
                    x={tip.x}
                    y={tip.y}
                    textAnchor={anchor}
                    dominantBaseline={angle > 60 && angle < 120 ? "auto" : "middle"}
                    className={`hidden font-sans text-[3.1px] font-semibold transition-colors sm:block ${on ? "fill-plum" : "fill-ink"}`}
                  >
                    {nameOf(id)}
                  </text>
                  {/* Focus ring for keyboard users, drawn around the ray. */}
                  <g transform={rayTransform(angle)} className="opacity-0 group-focus-visible:opacity-100">
                    <rect x="-6" y={-SUN.rayOuter - 3} width="12" height={SUN.rayOuter - SUN.rayInner + 6} rx="6" fill="none" stroke="var(--navy)" strokeWidth="0.7" />
                  </g>
                </Link>
              );
            })}
            <path
              d={`M ${SUN.cx - SUN.disc} ${SUN.cy} A ${SUN.disc} ${SUN.disc} 0 0 1 ${SUN.cx + SUN.disc} ${SUN.cy} Z`}
              fill="var(--first-light)"
            />
            <rect x="-14" y={SUN.cy + 2} width="148" height="4" rx="2" fill="var(--navy)" />
          </svg>
        </div>

        {/* Chips: the touch-friendly way to choose a ray, and a text list for
            everyone. */}
        <ul className="mx-auto mt-10 flex max-w-[56rem] flex-wrap justify-center gap-2.5">
          {CONSTITUENCY_ORDER.map((id) => (
            <li key={id}>
              <Link
                href={`/wards#${id}`}
                onMouseEnter={() => setActive(id)}
                onMouseLeave={() => setActive(null)}
                onFocus={() => setActive(id)}
                onBlur={() => setActive(null)}
                className={`inline-flex min-h-11 items-center gap-2 rounded-pill px-4 text-[0.9375rem] font-medium transition-colors ${
                  active === id ? "bg-navy text-white" : "bg-paper text-navy ring-1 ring-rule hover:ring-navy"
                }`}
              >
                <span aria-hidden="true" className={`size-1.5 rounded-full ${active === id ? "bg-first-light" : "bg-sunrise"}`} />
                {nameOf(id)}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

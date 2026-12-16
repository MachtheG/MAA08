"use client";

import type { CSSProperties } from "react";
import { useContent } from "@/content/useContent";
import { cleanCopy } from "@/lib/site";
import { StatusBadge } from "@/components/ui/Status";

/**
 * Career timeline. Horizontal on desktop (one column per milestone on a
 * hairline track), vertical on phones and tablets. Years in Unbounded,
 * descriptions in Instrument Sans; dots in navy, the present in First Light.
 */
export function Timeline() {
  const { timeline } = useContent();
  const last = timeline.length - 1;

  return (
    <ol className="relative grid gap-0 lg:grid-cols-4 lg:gap-x-8 lg:gap-y-14">
      {/* The track: one vertical line on phones; on desktop each milestone
          carries its own segment, so every row reads as a horizontal line. */}
      <span aria-hidden="true" className="absolute bottom-2 left-[0.4375rem] top-2 w-px bg-rule lg:hidden" />
      {timeline.map((item, i) => {
        const detail = cleanCopy(item.detail);
        const now = i === last;
        return (
          <li
            key={item.id}
            data-reveal
            style={{ "--reveal-delay": `${Math.min(i, 7) * 50}ms` } as CSSProperties}
            className="relative pb-10 pl-10 last:pb-0 lg:pb-0 lg:pl-0 lg:pt-10 lg:before:absolute lg:before:left-0 lg:before:-right-8 lg:before:top-[0.4375rem] lg:before:h-px lg:before:bg-rule lg:before:content-[''] lg:[&:nth-child(4n+1)]:before:right-0"
          >
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 z-10 size-[0.9375rem] rounded-full ring-4 ring-paper lg:top-0 ${
                now ? "bg-first-light ring-offset-0 outline outline-1 outline-gold" : "bg-navy"
              }`}
            />
            <p className="whitespace-nowrap font-display text-[1.25rem] font-bold leading-none tracking-[-0.01em] text-navy tabular sm:text-[1.5rem]">{item.year}</p>
            <h3 className="mt-3 font-sans text-[1rem] font-semibold leading-snug text-ink">{item.title}</h3>
            {detail && <p className="mt-1.5 max-w-[48ch] text-small text-muted">{detail}</p>}
            <StatusBadge status={item.status} className="mt-3" />
          </li>
        );
      })}
    </ol>
  );
}

"use client";

import { useSyncExternalStore } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { ELECTION_ISO } from "@/lib/election";

/**
 * Kenya's next general election: the second Tuesday in August of the fifth
 * year (Constitution, Art. 101) — 10 August 2027, EAT.
 *
 * Rendering without a flash or a hydration mismatch:
 * 1. The server can't know "now", so each figure renders into a fixed-width
 *    tabular slot, empty, marked `data-cd`.
 * 2. `fillCountdown` (src/lib/election.ts) runs inline right after the
 *    header and fills every slot before first paint.
 * 3. React hydrates with the server snapshot, then re-renders from the live
 *    clock, which ticks once a minute.
 */
const TARGET = Date.parse(ELECTION_ISO);
const MINUTE = 60_000;

function subscribe(onChange: () => void) {
  let interval: ReturnType<typeof setInterval> | undefined;
  const timeout = setTimeout(() => {
    onChange();
    interval = setInterval(onChange, MINUTE);
  }, MINUTE - (Date.now() % MINUTE));
  return () => {
    clearTimeout(timeout);
    if (interval) clearInterval(interval);
  };
}
const getSnapshot = () => Math.floor(Date.now() / MINUTE);
const getServerSnapshot = () => null;

export function useRemaining() {
  const bucket = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  if (bucket === null) return null;
  const s = Math.max(0, Math.floor((TARGET - bucket * MINUTE) / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor(s / 3600) % 24,
    minutes: Math.floor(s / 60) % 60,
    passed: s === 0,
  };
}

const pad = (n: number) => String(n).padStart(2, "0");

/** One figure in a reserved slot; it fades gently when its value changes. */
function Figure({ part, value }: { part: "d" | "h" | "m"; value?: number }) {
  return (
    <span
      key={value ?? "empty"}
      data-cd={part}
      suppressHydrationWarning
      className={`${value === undefined ? "" : "tick"} inline-block text-right tabular ${part === "d" ? "min-w-[3ch]" : "min-w-[2ch]"}`}
    >
      {value === undefined ? "" : part === "d" ? value : pad(value)}
    </span>
  );
}

/** Days / Hrs / Min, in Instrument Sans tabular figures (Unbounded never runs below 18px). */
export function Countdown({ className = "" }: { className?: string }) {
  const { t } = useLanguage();
  const r = useRemaining();
  const c = t.ui.countdown;

  if (r?.passed) return <p className={`font-semibold text-navy ${className}`}>{c.passed}</p>;

  const units = [
    { part: "d" as const, value: r?.days, label: c.daysShort },
    { part: "h" as const, value: r?.hours, label: c.hoursShort },
    { part: "m" as const, value: r?.minutes, label: c.minutesShort },
  ];

  return (
    <div className={className}>
      <p className="sr-only">
        {c.label}. {c.dateLine}.
      </p>
      <dl aria-hidden="true" className="flex items-baseline gap-3 sm:gap-4">
        {units.map((u) => (
          <div key={u.part} className={`flex items-baseline gap-1 ${u.part === "m" ? "max-[419px]:hidden" : ""}`}>
            <dd className="order-1 font-sans text-[1.0625rem] font-bold leading-none text-navy sm:text-[1.125rem]">
              <Figure part={u.part} value={u.value} />
            </dd>
            <dt className="order-2 text-[0.75rem] font-medium text-muted">{u.label}</dt>
          </div>
        ))}
      </dl>
    </div>
  );
}

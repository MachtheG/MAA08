import { SunMark } from "./SunMark";

/**
 * The name lock-up, set in live text so it stays sharp and translatable:
 * kicker "HON. AMB. MOHAMED ABDI", the wordmark AFFEY (Unbounded 900) and
 * the sub-line "FOR GOVERNOR · WAJIR COUNTY · 2027", beside the sun mark.
 *
 * - full:    the brand kit lock-up, sun beside the type (footer, OG card)
 * - compact: the header version — sun, AFFEY, and a small "GOVERNOR · WAJIR"
 * - stacked: the mobile version — sun above the type, centred
 */
export function AffeyLockup({
  variant = "full",
  kicker = "Hon. Amb. Mohamed Abdi",
  subline = "For Governor · Wajir County · 2027",
  compactLine = "Governor · Wajir 2027",
  className = "",
}: {
  variant?: "full" | "compact" | "stacked";
  kicker?: string;
  subline?: string;
  compactLine?: string;
  className?: string;
}) {
  if (variant === "compact") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <SunMark size={40} color="var(--gold)" barColor="var(--navy)" />
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.375rem] font-black tracking-[-0.01em] text-navy">AFFEY</span>
          <span className="mt-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted max-[439px]:hidden">{compactLine}</span>
        </span>
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`}>
        <SunMark size={84} color="var(--gold)" barColor="var(--navy)" />
        <span className="kicker mt-4">{kicker}</span>
        <span className="mt-2 font-display text-[3.25rem] font-black leading-[0.9] tracking-[-0.02em] text-navy">AFFEY</span>
        <span className="mt-3 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink">{subline}</span>
      </span>
    );
  }

  return (
    <span className={`inline-flex flex-wrap items-center gap-x-6 gap-y-4 ${className}`}>
      <SunMark size={112} color="var(--gold)" barColor="var(--navy)" />
      <span className="flex flex-col">
        <span className="kicker">{kicker}</span>
        <span className="mt-1.5 font-display text-[clamp(3rem,2.4rem+2.6vw,4.5rem)] font-black leading-[0.9] tracking-[-0.02em] text-navy">
          AFFEY
        </span>
        <span className="mt-2.5 text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[0.8125rem]">{subline}</span>
      </span>
    </span>
  );
}

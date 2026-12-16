import { type ReactNode } from "react";
import { DawnRule } from "@/components/brand/DawnRule";

/** A kicker label: a short dawn-rule segment, then the tracked plum label. */
export function Kicker({ children, className = "", as: As = "p" }: { children: ReactNode; className?: string; as?: "p" | "span" }) {
  return (
    <As className={`kicker flex items-center gap-3 ${className}`}>
      <DawnRule variant="short" className="w-6" />
      {children}
    </As>
  );
}

/** Section opening: kicker, H2, optional intro and action. */
export function SectionHead({
  kicker,
  title,
  intro,
  action,
  id,
  align = "left",
  className = "",
}: {
  kicker?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  /** Something that belongs beside the heading on desktop, e.g. "See all →". */
  action?: ReactNode;
  id?: string;
  align?: "left" | "center";
  className?: string;
}) {
  const center = align === "center";
  return (
    <header
      data-reveal
      className={`flex flex-col gap-6 ${action ? "md:flex-row md:items-end md:justify-between" : ""} ${center ? "items-center text-center" : ""} ${className}`}
    >
      <div className={center ? "flex flex-col items-center" : ""}>
        {kicker && <Kicker>{kicker}</Kicker>}
        <h2 id={id} className={`max-w-[22ch] text-h2 ${kicker ? "mt-5" : ""}`}>
          {title}
        </h2>
        {intro && <p className="mt-5 max-w-[60ch] text-lead text-muted">{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}

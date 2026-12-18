"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { StatusBadge } from "@/components/ui/Status";
import { Icon } from "@/components/ui/Icon";
import type { Status } from "@/content/candidate";

/** A news or event card. White on mist, or mist on white (`onWhite`). */
export function NewsCard({
  kind,
  title,
  // date,
  excerpt,
  status,
  onWhite = false,
  headingLevel = "h3",
}: {
  kind: "News" | "Event";
  title: string;
  // date: string;
  excerpt: string;
  status: Status;
  onWhite?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { t } = useLanguage();
  return (
    <article
      className={`flex h-full flex-col rounded-[var(--radius-card)] p-7 sm:p-8 ${onWhite ? "bg-mist" : "bg-paper ring-1 ring-rule"}`}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="kicker">{kind === "News" ? t.ui.news.kindNews : t.ui.news.kindEvent}</span>
        <span aria-hidden="true" className="size-1 rounded-full bg-rule" />
        <span className="inline-flex items-center gap-1.5 text-small text-muted">
          {/* <Icon name="calendar" size={16} /> */}
          {/* {date} */}
        </span>
      </div>
      <Heading className="mt-5 font-sans text-[1.25rem] font-semibold leading-snug tracking-[-0.005em] text-navy">{title}</Heading>
      <p className="mt-3 line-clamp-4 text-muted">{excerpt}</p>
      <StatusBadge status={status} className="mt-auto self-start pt-0 [&:not(:empty)]:mt-5" />
    </article>
  );
}

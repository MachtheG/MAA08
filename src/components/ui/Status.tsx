"use client";

import { type ReactNode } from "react";
import type { Status } from "@/content/candidate";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PRESENTATION_MODE } from "@/lib/site";

/**
 * A small, quiet pill marking draft or unconfirmed content. Verified items
 * carry no mark at all. In presentation mode nothing here renders.
 */
export function StatusBadge({ status, className = "" }: { status: Status; className?: string }) {
  const { t } = useLanguage();
  if (PRESENTATION_MODE || status === "verified") return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-pill bg-mist px-2.5 py-1 text-[0.75rem] font-semibold leading-none text-plum ${className}`}
    >
      <span aria-hidden="true" className="size-1.5 rounded-full bg-sunrise" />
      {t.ui.status[status]}
    </span>
  );
}

/** A builder's note to the campaign (not copy). Hidden in presentation mode. */
export function DraftNote({ children, className = "" }: { children: ReactNode; className?: string }) {
  if (PRESENTATION_MODE) return null;
  return (
    <p role="note" className={`rounded-[var(--radius-input)] bg-mist px-4 py-3 text-small text-muted ${className}`}>
      {children}
    </p>
  );
}

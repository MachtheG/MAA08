"use client";

import { ACTIVE_LOCALES, LOCALE_LABELS, LOCALE_SHORT } from "@/i18n/config";
import { useLanguage } from "@/i18n/LanguageProvider";

/**
 * EN / SW / SO as one pill-shaped segmented control. The active language
 * is a white pill on mist; every segment is at least 44px wide.
 */
export function LanguageToggle({ className = "", size = "sm" }: { className?: string; size?: "sm" | "lg" }) {
  const { locale, setLocale, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.common.langLabel}
      className={`inline-flex rounded-pill p-0.5 ${size === "lg" ? "bg-mist" : "bg-paper ring-1 ring-rule"} ${className}`}
    >
      {ACTIVE_LOCALES.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            lang={l}
            onClick={() => setLocale(l)}
            aria-pressed={active}
            className={`grid place-items-center rounded-pill font-semibold transition-[background-color,color,box-shadow] duration-(--duration-quick) ${
              size === "lg"
                ? "h-12 min-w-16 px-4 text-[1rem]"
                : "relative h-8 min-w-11 px-2.5 text-[0.75rem] after:absolute after:inset-x-0 after:-inset-y-1.5 after:content-['']"
            } ${active ? "bg-navy text-white shadow-sm" : "text-muted hover:text-navy"}`}
          >
            <span aria-hidden="true">{LOCALE_SHORT[l]}</span>
            <span className="sr-only">{LOCALE_LABELS[l]}</span>
          </button>
        );
      })}
    </div>
  );
}

"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageProvider";

const KEYS = {
  "/": "home",
  "/story": "story",
  "/vision": "vision",
  "/record": "record",
  "/wards": "wards",
  "/news": "news",
  "/get-involved": "getInvolved",
} as const;

/**
 * Page titles are set in English by each route's metadata (for crawlers and
 * share cards). Once a visitor picks Kiswahili or Somali, this keeps the
 * browser-tab title in the same language: "Page · Affey for Governor 2027".
 */
export function LocalizedTitle() {
  const pathname = usePathname();
  const { t, locale } = useLanguage();
  useEffect(() => {
    if (pathname.startsWith("/styleguide")) return;
    const ti = t.dawn.titles;
    const key = KEYS[pathname as keyof typeof KEYS] ?? "notFound";
    const want = `${ti[key]} · ${ti.suffix}`;
    const apply = () => {
      if (document.title !== want) document.title = want;
    };
    apply();
    // Next streams the route's metadata <title> after hydration; re-apply
    // whenever the head changes so the localized title stays in place.
    const mo = new MutationObserver(apply);
    mo.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => mo.disconnect();
  }, [pathname, locale, t]); // English matches the route metadata, so switching back restores it.
  return null;
}

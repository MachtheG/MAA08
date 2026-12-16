"use client";

import Link from "next/link";
import { useLanguage } from "@/i18n/LanguageProvider";
import { navRoutes } from "@/lib/nav";
import { HASHTAG, PRESENTATION_MODE } from "@/lib/site";
import { AffeyLockup } from "./brand/AffeyLockup";
import { DawnRule } from "./brand/DawnRule";
import { FlagBadge } from "./brand/FlagBadge";
import { Container } from "./ui/Container";

/**
 * Footer on mist, topped by the dawn rule — never a dark footer. Large
 * lock-up, slogan and Somali line; three link columns; the hashtag with the
 * flag; and the photo credits the CC BY-SA licence requires.
 */

// CONFIRM: the campaign's real social handles. Nothing renders until set.
const SOCIAL: { label: string; href: string }[] = [];

export function SiteFooter() {
  const { t } = useLanguage();
  const d = t.dawn;
  const f = d.footer;

  const columns = [
    { title: f.explore, links: navRoutes.slice(0, 5).map((r) => ({ href: r.href, label: d.nav[r.key] })) },
    {
      title: f.takePart,
      links: [
        { href: "/get-involved#volunteer", label: t.ui.footer.volunteer },
        { href: "/get-involved#donate", label: d.nav.donate },
        { href: "/wards#find", label: d.constituencies.find },
      ],
    },
    {
      title: f.campaign,
      links: [
        { href: "/story", label: d.story.kicker },
        { href: "/news", label: d.news.kicker },
        // CONFIRM: a campaign contact address or page.
      ],
    },
  ];

  return (
    <footer className="bg-mist">
      <DawnRule height={5} />
      <Container className="pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-x-10">
          <div className="lg:col-span-5">
            <AffeyLockup variant="full" kicker={d.lockup.kicker} subline={d.lockup.subline} />
            <p className="mt-10 font-display text-[1.375rem] font-bold leading-tight text-navy sm:text-[1.625rem]">
              {d.slogan.lead} <span className="marker">{d.slogan.tail}</span>
            </p>
            <p className="mt-2 text-muted">{d.somaliLine}</p>
            <p className="mt-6 flex items-center gap-3 font-semibold text-navy">
              {HASHTAG}
              <FlagBadge />
            </p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7 lg:pt-2">
            {columns.map((col) => (
              <nav key={col.title} aria-label={col.title}>
                <h2 className="kicker !text-muted">{col.title}</h2>
                <ul className="mt-4">
                  {col.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-11 items-center text-navy underline-offset-4 transition-colors hover:text-plum hover:underline"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
            {SOCIAL.length > 0 && (
              <div className="sm:col-span-3">
                <h2 className="kicker !text-muted">{f.follow}</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {SOCIAL.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} rel="noopener noreferrer" className="inline-flex min-h-11 items-center rounded-pill bg-paper px-4 text-navy hover:text-plum">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-rule pt-8 text-small text-muted lg:flex-row lg:items-start lg:justify-between lg:gap-10">
          <p className="shrink-0">{f.copyright}</p>
          <p className="lg:max-w-[64ch] lg:text-right">
            {f.credits}: Wajir town by Ahmed Abdi Muhumed, via{" "}
            <a className="underline hover:text-navy" href="https://commons.wikimedia.org/wiki/File:SPROUTING_BUILDINGS_IN_WAJIR.jpg" rel="noopener noreferrer">
              Wikimedia Commons
            </a>
            ,{" "}
            <a className="underline hover:text-navy" href="https://creativecommons.org/licenses/by-sa/4.0/" rel="noopener noreferrer">
              CC BY-SA 4.0
            </a>{" "}
            (cropped).
          </p>
        </div>

        {!PRESENTATION_MODE && (
          <p role="note" className="mt-6 inline-flex items-center gap-2 rounded-pill bg-paper px-3.5 py-1.5 text-[0.75rem] font-medium text-muted ring-1 ring-rule">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-sunrise" />
            {f.draftNotice}
          </p>
        )}
      </Container>
    </footer>
  );
}

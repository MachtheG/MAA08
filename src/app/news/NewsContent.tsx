"use client";

import { useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/SectionHead";
import { NewsCard } from "@/components/NewsCard";
import { SunMark } from "@/components/brand/SunMark";
import { useContent } from "@/content/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";

type Filter = "all" | "News" | "Event";

/** News and events as a card grid, with category filter pills. */
export function NewsContent() {
  const { t } = useLanguage();
  const { newsItems } = useContent();
  const d = t.dawn.news;
  const [filter, setFilter] = useState<Filter>("all");
  const shown = filter === "all" ? newsItems : newsItems.filter((n) => n.kind === filter);

  const pills: { id: Filter; label: string }[] = [
    { id: "all", label: d.all },
    { id: "News", label: t.ui.news.kindNews },
    { id: "Event", label: t.ui.news.kindEvent },
  ];

  return (
    <>
      <PageHero kicker={t.ui.news.kicker} title={t.ui.news.title} intro={t.ui.news.intro} />

      <section className="bg-mist py-section">
        <Container>
          <div role="group" aria-label={d.filterLabel} className="flex flex-wrap gap-2">
            {pills.map((p) => {
              const on = filter === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setFilter(p.id)}
                  className={`min-h-11 rounded-pill px-5 text-[0.9375rem] font-semibold text-navy transition-[box-shadow,background-color] duration-(--duration-quick) ${
                    on ? "bg-paper shadow-sm ring-[1.5px] ring-navy" : "bg-paper/60 ring-1 ring-rule hover:bg-paper"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div aria-live="polite" className="mt-10">
            {shown.length > 0 ? (
              <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {shown.map((n, i) => (
                  <li key={n.id} data-reveal style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as CSSProperties}>
                                                 <NewsCard headingLevel="h2" kind={n.kind} title={n.title} excerpt={n.excerpt} status={n.status} />
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center rounded-[var(--radius-card)] bg-paper px-6 py-16 text-center ring-1 ring-rule">
                <SunMark size={88} color="var(--rule)" barColor="var(--field)" />
                <p className="mt-6 max-w-[44ch] text-muted">{d.empty}</p>
              </div>
            )}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <div data-reveal className="rounded-[var(--radius-card)] bg-mist px-7 py-14 sm:px-12 lg:px-20 lg:py-20">
            <Kicker>{t.dawn.cta.kicker}</Kicker>
            <h2 className="mt-5 max-w-[20ch] text-h2">{t.ui.news.updatesHeading}</h2>
            <p className="mt-5 max-w-[52ch] text-lead text-muted">{t.ui.news.updatesBody}</p>
            <div className="mt-9">
              <Button href="/get-involved#volunteer" variant="primary" size="lg" arrow>
                {t.ui.news.updatesCta}
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

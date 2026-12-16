"use client";

import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/SectionHead";
import { StatusBadge } from "@/components/ui/Status";
import { Icon, pillarIcon } from "@/components/ui/Icon";
import { useContent } from "@/content/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";

/** All priorities as numbered sections with anchors and a sticky index. */
export function VisionContent() {
  const { t } = useLanguage();
  const { visionPillars, visionIntro } = useContent();
  const d = t.dawn.vision;

  return (
    <>
      <PageHero kicker={t.ui.vision.kicker} title={t.ui.vision.title} intro={t.ui.vision.intro} />

      <section className="bg-mist py-section">
        <Container className="grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <aside className="min-w-0 lg:col-span-3">
            <nav aria-label={d.onThisPage} className="lg:sticky lg:top-28">
              <p className="kicker !text-muted">{d.onThisPage}</p>
              <ol className="mt-4 flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-0 lg:overflow-visible">
                {visionPillars.map((p) => (
                  <li key={p.id} className="shrink-0">
                    <a
                      href={`#${p.id}`}
                      className="flex min-h-11 items-center gap-3 rounded-pill bg-paper px-4 text-[0.9375rem] font-medium text-navy ring-1 ring-rule transition-colors hover:text-plum lg:rounded-none lg:bg-transparent lg:px-0 lg:ring-0"
                    >
                      <span className="font-display text-[0.8125rem] font-bold text-plum tabular">{p.number}</span>
                      {p.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <div className="min-w-0 lg:col-span-9">
            <p data-reveal className="max-w-[60ch] text-lead text-ink">
              {visionIntro}
            </p>
            <ol className="mt-12 space-y-5">
              {visionPillars.map((p, i) => (
                <li
                  key={p.id}
                  id={p.id}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 2) * 60}ms` } as CSSProperties}
                  className="scroll-mt-32 rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-rule sm:p-10"
                >
                  <div className="flex items-start justify-between gap-6">
                    <span className="grid size-12 place-items-center rounded-full bg-mist text-plum">
                      <Icon name={pillarIcon[p.id] ?? "pin"} />
                    </span>
                    <span aria-hidden="true" className="font-display text-[3rem] font-bold leading-none tracking-[-0.02em] text-field tabular">
                      {p.number}
                    </span>
                  </div>
                  <h2 className="mt-6 text-h3 sm:text-[2rem]">{p.title}</h2>
                  <p className="mt-3 max-w-[56ch] text-lead text-plum">{p.promise}</p>
                  <StatusBadge status={p.status} className="mt-4" />
                  <ul className="mt-7 grid gap-3 border-t border-rule pt-7">
                    {p.points.map((pt, j) => (
                      <li key={j} className="grid grid-cols-[1.5rem_minmax(0,1fr)] gap-3 text-ink/90">
                        <Icon name="check" size={20} className="mt-[0.2em] text-plum" />
                        <span className="max-w-[68ch]">{pt}</span>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <div data-reveal className="relative overflow-hidden rounded-[var(--radius-card)] bg-mist">
            <div className="px-7 py-14 sm:px-12 lg:px-20 lg:py-20">
              <Kicker>{t.dawn.cta.kicker}</Kicker>
              <h2 className="mt-5 max-w-[20ch] text-h2">{t.ui.vision.helpHeading}</h2>
              <p className="mt-5 max-w-[56ch] text-lead text-muted">{t.ui.vision.helpBody}</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Button href="/get-involved" variant="primary" size="lg" arrow>
                  {t.ui.vision.helpCtaPriorities}
                </Button>
                <Button href="/wards" variant="outline" size="lg">
                  {t.ui.vision.helpCtaCounty}
                </Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

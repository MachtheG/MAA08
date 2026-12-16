"use client";

import type { CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { DraftNote } from "@/components/ui/Status";
import { Icon } from "@/components/ui/Icon";
import { useContent } from "@/content/useContent";
import { educationSource, recordSources } from "@/content/candidate";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PRESENTATION_MODE } from "@/lib/site";

function SourceLink({ url, label, text, newTab }: { url: string; label: string; text: string; newTab: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-small font-semibold text-navy underline-offset-4 hover:text-plum hover:underline"
    >
      {text}: {label}
      <span aria-hidden="true">↗</span>
      <span className="sr-only">{newTab}</span>
    </a>
  );
}

/** Milestones and achievements; every entry with a public source links to it. */
export function RecordContent() {
  const { t } = useLanguage();
  const { recordVerified, countyAchievements, profile } = useContent();
  const src = t.dawn.record.source;

  return (
    <>
      <PageHero kicker={t.ui.record.kicker} title={t.ui.record.title} intro={PRESENTATION_MODE ? t.dawn.presentation.recordIntro : t.ui.record.intro} arch={{ alt: t.dawn.hero.portraitAlt }} />

      <section className="bg-mist py-section">
        <Container>
          <SectionHead kicker={t.dawn.timeline.kicker} title={t.ui.record.nationalKicker} />
          <ul className="mt-block grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {recordVerified.map((r, i) => (
              <li
                key={r.title}
                data-reveal
                style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as CSSProperties}
                className="flex flex-col rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-rule"
              >
                <Icon name="check" className="text-plum" />
                <h3 className="mt-5 font-sans text-[1.1875rem] font-semibold leading-snug text-navy">{r.title}</h3>
                <p className="mt-2 text-muted">{r.detail}</p>
                {recordSources[i] && <SourceLink newTab={t.dawn.a11y.newTab} url={recordSources[i].url} label={recordSources[i].label} text={src} />}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CONFIRM: every figure in this section is unsourced (see
          src/content/candidate.ts). It is hidden in presentation mode until
          the campaign supplies a source for each entry. */}
      {!PRESENTATION_MODE && (
        <section className="bg-paper py-section">
          <Container>
            <SectionHead kicker={t.ui.record.kicker} title={t.ui.record.countyKicker} />
            <DraftNote className="mt-6 max-w-[60ch]">
              {t.dawn.recordCountyNote}
            </DraftNote>
            <ul className="mt-block grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {countyAchievements.map((r, i) => (
                <li
                  key={r.title}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as CSSProperties}
                  className="rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-rule"
                >
                  <h3 className="font-sans text-[1.1875rem] font-semibold leading-snug text-navy">{r.title}</h3>
                  <p className="mt-2 text-muted">{r.detail}</p>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section className={`${PRESENTATION_MODE ? "bg-paper" : "bg-mist"} py-section`}>
        <Container className="grid gap-12 md:grid-cols-2 lg:gap-16">
          <div data-reveal>
            <p className="kicker">{t.ui.record.educationKicker}</p>
            <ul className="mt-6 space-y-6">
              {profile.education.map((e) => (
                <li key={e.degree}>
                  <p className="font-display text-h3 font-bold">{e.degree}</p>
                  <p className="mt-1 text-muted">{e.institution}</p>
                </li>
              ))}
            </ul>
            <SourceLink newTab={t.dawn.a11y.newTab} url={educationSource.url} label={educationSource.label} text={src} />
          </div>
          <div data-reveal>
            <p className="kicker">{t.ui.record.languagesKicker}</p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {profile.languages.map((l) => (
                <li key={l} className="rounded-pill bg-paper px-5 py-2.5 font-display text-[1.25rem] font-semibold text-navy ring-1 ring-rule">
                  {l}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-rule pt-10 md:col-span-2">
            <Button href="/vision" variant="primary" size="lg" arrow>
              {t.ui.record.ctaVision}
            </Button>
            <Button href="/story" variant="outline" size="lg">
              {t.ui.record.ctaStory}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

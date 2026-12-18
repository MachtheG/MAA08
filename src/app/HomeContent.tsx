"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { HomeHero } from "@/components/home/HomeHero";
import { SixRays } from "@/components/home/SixRays";
import { Timeline } from "@/components/Timeline";
import { PriorityCard } from "@/components/PriorityCard";
import { NewsCard } from "@/components/NewsCard";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { SectionHead, Kicker } from "@/components/ui/SectionHead";
import { DawnRule } from "@/components/brand/DawnRule";
import { SunMark } from "@/components/brand/SunMark";
import { useContent } from "@/content/useContent";
import { contentEn } from "@/content/candidate";
import { candidatePhotos } from "@/content/imagery";
import { useLanguage } from "@/i18n/LanguageProvider";

/**
 * The presentation page. Sections alternate paper → mist → paper … and
 * never use a solid-colour background.
 *
 * Not carried over from the previous design, deliberately:
 * - the pull quote: it was attributed to "Anonymous" and paraphrased the
 *   site's own prose, so it cannot be attributed to the candidate. Removed
 *   rather than invented. CONFIRM a real, sourced quote to restore it.
 * - the key-numbers band: the repo has no sourced figures to show.
 */
export function HomeContent() {
  return (
    <>
      <HomeHero />
      <SixRays />
      <Service />
      <Vision />
      <Story />
      <News />
      <CtaClose />
    </>
  );
}

/** Three decades in public service (white). */
function Service() {
  const { t } = useLanguage();
  return (
    <section className="bg-paper py-section">
      <Container>
        <SectionHead
          kicker={t.dawn.timeline.kicker}
          title={t.dawn.timeline.title}
          action={<Button href="/record" variant="link">{t.ui.story.ctaRecord}</Button>}
        />
        <div className="mt-block">
          <Timeline />
        </div>
      </Container>
    </section>
  );
}

/** A vision for Wajir (mist): three numbered priority cards. */
function Vision() {
  const { t } = useLanguage();
  const { visionPillars } = useContent();
  const d = t.dawn.vision;
  return (
    <section className="bg-mist py-section">
      <Container>
        <SectionHead
          kicker={d.kicker}
          title={d.title}
          intro={t.ui.vision.intro}
          action={<Button href="/vision" variant="link">{d.seeAll}</Button>}
        />
        <ul className="mt-block grid gap-5 md:grid-cols-3">
          {visionPillars.slice(0, 3).map((p, i) => (
            <li key={p.id} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}>
              <PriorityCard id={p.id} number={p.number} title={p.title} summary={p.promise} readMore={d.readMore} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** The Story (white): a rounded photograph and the existing introduction. */
function Story() {
  const { t } = useLanguage();
  const { storyIntro } = useContent();
  const d = t.dawn.story;
  return (
    <section className="bg-paper py-section">
      <Container className="grid items-center gap-x-16 gap-y-12 lg:grid-cols-12">
        <figure data-reveal className="lg:col-span-6">
          {/* CONFIRM: a higher-resolution original of this photograph (533px wide). */}
          <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-media)] bg-mist">
            <Image
              src={candidatePhotos.youth.src}
              alt={d.photoAlt}
              fill
              quality={80}
              sizes="(min-width: 1024px) 560px, 92vw"
              className="object-cover object-[50%_30%] transition-transform duration-700 ease-(--ease-out-quart) hover:scale-[1.03]"
            />
          </div>
        </figure>
        <div className="lg:col-span-6">
          <Kicker>{d.kicker}</Kicker>
          <h2 data-reveal className="mt-5 max-w-[20ch] text-h2">
            {d.title}
          </h2>
          <p data-reveal className="mt-6 max-w-[60ch] text-lead text-muted">
            {storyIntro}
          </p>
          <div data-reveal className="mt-8">
            <Button href="/story" variant="outline">
              {d.readStory}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** News preview (mist): the latest three items. */
function News() {
  const { t } = useLanguage();
  const { newsItems } = useContent();
  const d = t.dawn.news;
  // Sort by the English dates (ids and order are identical across locales).
  // const when = (id: string) => Date.parse(contentEn.newsItems.find((n) => n.id === id)?.date ?? "") || 0;
  // const latest = [...newsItems].sort((a, b) => when(b.id) - when(a.id)).slice(0, 3);
    // Show the first three items, in the order they appear in the content file.
  const latest = newsItems.slice(0, 3);
  if (latest.length === 0) return null;

  return (
    <section className="bg-mist py-section">
      <Container>
        <SectionHead kicker={d.kicker} title={d.title} action={<Button href="/news" variant="link">{d.seeAll}</Button>} />
        <ul className="mt-block grid gap-5 md:grid-cols-3">
          {latest.map((n, i) => (
            <li key={n.id} data-reveal style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}>
              <NewsCard kind={n.kind} title={n.title} excerpt={n.excerpt} status={n.status} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/** "This campaign belongs to Wajir." (white): a large mist card, not a band. */
function CtaClose() {
  const { t } = useLanguage();
  const d = t.dawn.cta;
  return (
    <section className="bg-paper py-section">
      <Container>
        <div data-reveal className="relative isolate overflow-hidden rounded-[var(--radius-card)] bg-mist">
          <DawnRule height={5} />
          <SunMark
            size="46%"
            color="var(--navy)"
            className="pointer-events-none absolute -bottom-[3%] -right-[6%] -z-10 h-auto opacity-[0.05]"
          />
          <div className="px-7 py-14 sm:px-12 sm:py-16 lg:px-20 lg:py-24">
            <Kicker>{d.kicker}</Kicker>
            <h2 className="mt-5 max-w-[16ch] text-h2">{d.title}</h2>
            <p className="mt-6 max-w-[52ch] text-lead text-muted">{d.body}</p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button href="/get-involved#donate" variant="donate" size="lg">
                {d.donate}
              </Button>
              <Button href="/get-involved" variant="primary" size="lg" arrow>
                {d.involved}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

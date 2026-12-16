"use client";

import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { StatusBadge } from "@/components/ui/Status";
import { Timeline } from "@/components/Timeline";
import { useContent } from "@/content/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cleanCopy } from "@/lib/site";

/**
 * Long-form reading layout: a 68ch measure, chapter headings, rounded
 * inline photographs with captions, then the timeline.
 */
export function StoryContent() {
  const { t } = useLanguage();
  const { storyChapters, storyIntro } = useContent();

  return (
    <>
      <PageHero kicker={t.ui.story.kicker} title={t.ui.story.title} intro={storyIntro} arch={{ alt: t.dawn.hero.portraitAlt }} />

      <section className="bg-mist py-section">
        <Container width="prose" className="!max-w-[calc(68ch+5rem)]">
          <ol className="space-y-24">
            {storyChapters.map((ch, i) => {
              const body = ch.body.map(cleanCopy).filter(Boolean);
              return (
                <li key={ch.id} id={ch.id} className="scroll-mt-32">
                  <article>
                    <p className="kicker">{ch.eyebrow}</p>
                    <h2 data-reveal className="mt-4 text-h2">
                      {ch.heading}
                    </h2>
                    <StatusBadge status={ch.status} className="mt-4" />
                    <div data-reveal className="mt-6 space-y-5 text-[1.125rem] leading-[1.7] text-ink/90">
                      {body.map((p, j) => (
                        <p key={j}>{p}</p>
                      ))}
                    </div>
                    {/* CONFIRM: these candidate photographs are small originals
                        (under 50 KB); supply higher-resolution versions, plus a caption
                        and alt text describing each (who, where, when). */}
                    {ch.image && i % 2 === 0 && (
                      <figure data-reveal className="mt-10">
                        <div className="relative aspect-[3/2] overflow-hidden rounded-[var(--radius-media)] bg-paper">
                          <Image src={ch.image} alt="" fill quality={80} sizes="(min-width: 768px) 680px, 92vw" className="object-cover object-[50%_25%]" />
                        </div>
                      </figure>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <SectionHead kicker={t.ui.story.timelineKicker} title={t.ui.story.timelineHeading} />
          <div className="mt-block">
            <Timeline />
          </div>
          <div className="mt-block flex flex-wrap gap-3">
            <Button href="/vision" variant="primary" arrow>
              {t.ui.story.ctaVision}
            </Button>
            <Button href="/record" variant="outline">
              {t.ui.story.ctaRecord}
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

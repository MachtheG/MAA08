"use client";

import type { CSSProperties } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { DawnArch } from "@/components/brand/DawnArch";
import { DawnRule } from "@/components/brand/DawnRule";
import { SunMark } from "@/components/brand/SunMark";

/** The first sentence of a passage (the hero carries one line of biography). */
function firstSentence(text: string) {
  const m = /^.*?[.!?](?=\s|$)/.exec(text);
  return m ? m[0] : text;
}

const enter = (ms: number) => ({ "--enter-delay": `${ms}ms` }) as CSSProperties;

/**
 * Home hero, on white. The lock-up set large — the sun rising beside the
 * kicker, AFFEY in Unbounded 900, the sub-line — then the slogan, the
 * Somali line, one sentence of biography and the two actions. On the
 * right, the dawn-arch portrait. Both CTAs sit above the fold at 1280×720
 * and at 375×667.
 */
export function HomeHero() {
  const { t } = useLanguage();
  const d = t.dawn;

  return (
    <section className="bg-paper">
      <Container className="grid items-center gap-x-10 gap-y-12 pb-14 pt-8 sm:pt-12 lg:grid-cols-12 lg:pb-16 lg:pt-10">
        <div className="lg:col-span-7">
          <div className="flex items-center gap-4">
            <SunMark rise size={72} color="var(--gold)" barColor="var(--navy)" className="h-auto shrink-0 sm:w-[88px]" />
            <p className="kicker enter" style={enter(80)}>
              {d.lockup.kicker}
            </p>
          </div>

          <h1 className="mt-4">
            <span className="enter block font-display text-display font-black text-navy" style={enter(140)}>
              AFFEY
            </span>
            <span
              className="enter mt-3 block font-sans text-[0.8125rem] font-semibold uppercase tracking-[0.16em] text-ink sm:text-[0.9375rem]"
              style={enter(200)}
            >
              {d.lockup.subline}
            </span>
          </h1>

          <p
            className="enter mt-7 font-display text-[clamp(1.5rem,1.15rem+1.5vw,2.5rem)] font-extrabold uppercase leading-[1.08] tracking-[-0.01em] text-navy"
            style={enter(260)}
          >
            {d.slogan.lead} <span className="marker whitespace-nowrap">{d.slogan.tail}</span>
          </p>
          <p className="enter mt-3 text-[0.9375rem] font-medium text-plum" style={enter(300)}>
            {d.somaliLine}
          </p>

          <p className="enter mt-5 max-w-[54ch] text-lead text-muted" style={enter(340)}>
            {firstSentence(t.hero.lead)}
          </p>

          <div className="enter mt-8 flex flex-wrap gap-2.5 sm:gap-3" style={enter(400)}>
            <Button href="/get-involved#donate" variant="donate" size="lg" className="max-sm:!px-5">
              {d.nav.donate}
            </Button>
            <Button href="/record" variant="outline" size="lg" className="max-sm:!px-5">
              {d.hero.explore}
            </Button>
          </div>
        </div>

        {/* On desktop the arch is sized by the viewport height, so the CTAs
            beside it stay above the fold. */}
        <div className="flex justify-center lg:col-span-5 lg:justify-end">
          <DawnArch
            alt={d.hero.portraitAlt}
            priority
            sizes="(min-width: 1024px) 420px, (min-width: 640px) 384px, 82vw"
            className="w-full max-w-[20rem] sm:max-w-[24rem] lg:h-[min(calc(100svh-12rem),42rem)] lg:w-auto lg:max-w-none"
          />
        </div>
      </Container>
      <Container>
        <DawnRule variant="short" className="w-16" />
      </Container>
    </section>
  );
}

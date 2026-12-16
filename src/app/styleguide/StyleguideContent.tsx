"use client";

import { type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/SectionHead";
import { Icon, type IconName } from "@/components/ui/Icon";
import { AffeyLockup } from "@/components/brand/AffeyLockup";
import { DawnArch } from "@/components/brand/DawnArch";
import { DawnRule } from "@/components/brand/DawnRule";
import { FlagBadge } from "@/components/brand/FlagBadge";
import { SunMark } from "@/components/brand/SunMark";
import { PriorityCard } from "@/components/PriorityCard";
import { NewsCard } from "@/components/NewsCard";
import { Field, inputCls } from "@/components/forms/fields";
import { LanguageToggle } from "@/components/LanguageToggle";

/** Hidden, noindex reference page: every token and component in one place. */
const colours: { token: string; hex: string; use: string; dark?: boolean }[] = [
  { token: "--paper", hex: "#FFFFFF", use: "Page background" },
  { token: "--mist", hex: "#F3F3F3", use: "Alternate sections, cards, inputs" },
  { token: "--mist-2", hex: "#F2F2F2", use: "Hover on mist" },
  { token: "--rule", hex: "#E7E6EC", use: "Hairlines" },
  { token: "--field", hex: "#8A889F", use: "Form-field edge (3:1)", dark: true },
  { token: "--ink", hex: "#0A0830", use: "Body text", dark: true },
  { token: "--navy", hex: "#120B59", use: "Headings, primary", dark: true },
  { token: "--plum", hex: "#7A3F6E", use: "Kickers, accents", dark: true },
  { token: "--sunrise", hex: "#E0823A", use: "Donate, dawn rule" },
  { token: "--first-light", hex: "#FFD27A", use: "Sun mark, highlight" },
  { token: "--gold", hex: "#D4A537", use: "Thin accents, icons" },
  { token: "--muted", hex: "#55536E", use: "Secondary text", dark: true },
];

const icons: IconName[] = ["droplet", "herd", "health", "book", "road", "peace", "pin", "check", "calendar", "external", "alert", "menu", "close"];

function Block({ title, children, mist = false }: { title: string; children: ReactNode; mist?: boolean }) {
  return (
    <section className={`${mist ? "bg-mist" : "bg-paper"} py-20`}>
      <Container>
        <h2 className="font-sans"><Kicker as="span">{title}</Kicker></h2>
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}

export function StyleguideContent() {
  return (
    <>
      <section className="bg-paper pt-20">
        <Container>
          <h1 className="text-h2">A New Dawn — design system</h1>
          <p className="mt-4 max-w-[60ch] text-muted">Tokens, type, components and brand assets for the Affey 2027 site. Internal reference; not indexed.</p>
        </Container>
      </section>
      <Block title="Colour tokens">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {colours.map((c) => (
            <li key={c.token} className="overflow-hidden rounded-[var(--radius-card)] bg-mist">
              <div className="h-24 ring-1 ring-inset ring-rule" style={{ background: c.hex }} />
              <div className="p-4">
                <p className="font-semibold text-navy">{c.token}</p>
                <p className="text-small text-muted">
                  {c.hex} · {c.use}
                </p>
              </div>
            </li>
          ))}
          <li className="overflow-hidden rounded-[var(--radius-card)] bg-mist sm:col-span-2">
            <div className="h-24 bg-dawn" />
            <div className="p-4">
              <p className="font-semibold text-navy">--dawn</p>
              <p className="text-small text-muted">Portrait arch background only</p>
            </div>
          </li>
        </ul>
      </Block>

      <Block title="Type" mist>
        <div className="space-y-6">
          <p className="font-display text-display font-black text-navy">AFFEY</p>
          <p className="text-h1 font-display font-bold text-navy">H1 · A New Dawn</p>
          <p className="text-h2 font-display font-bold text-navy">H2 · Six rays, one county.</p>
          <p className="text-h3 font-display font-bold text-navy">H3 · Water & drought resilience</p>
          <p className="max-w-measure text-body">
            Body · Instrument Sans 17–18px, line-height 1.6, a measure of about 68 characters. Few Kenyans have carried their county&apos;s name across as many
            tables.
          </p>
          <p className="text-lead text-muted">Lead · muted secondary text, 7.4:1 on white.</p>
          <p className="text-small text-muted">Small · 14px captions and labels.</p>
          <Kicker>Kicker label</Kicker>
          <p className="font-display text-h2 font-bold text-navy">
            A New Dawn <span className="marker">for Wajir.</span>
          </p>
        </div>
      </Block>

      <Block title="Buttons and controls">
        <div className="flex flex-wrap items-center gap-3">
          <Button href="#" variant="donate">Donate</Button>
          <Button href="#" variant="primary" arrow>Get involved</Button>
          <Button href="#" variant="outline">Explore the record</Button>
          <Button href="#" variant="link">See all priorities</Button>
          <LanguageToggle />
          <LanguageToggle size="lg" />
        </div>
      </Block>

      <Block title="Cards" mist>
        <div className="grid gap-5 md:grid-cols-3">
          <PriorityCard id="water" number="01" title="Water & drought resilience" summary="Make reliable water a right, not a daily search — county-wide." readMore="Read more" />
          <NewsCard kind="News" title="A news card on mist" date="1 January 2027" excerpt="News cards on mist are white with a hairline border." status="verified" />
          <div className="rounded-[var(--radius-card)] bg-paper p-8 ring-1 ring-rule">
            <p className="font-semibold text-navy">Card on mist</p>
            <p className="mt-2 text-muted">White fill, hairline border, 24px radius. Cards on white use mist with no border.</p>
          </div>
        </div>
      </Block>

      <Block title="Form field">
        <div className="grid max-w-2xl gap-5 sm:grid-cols-2">
          <Field label="Full name" htmlFor="sg-name" required requiredLabel="Required">
            <input id="sg-name" className={inputCls} />
          </Field>
          <Field label="Phone number" htmlFor="sg-phone" error="Please enter a phone number we can reach you on.">
            <input id="sg-phone" aria-invalid="true" aria-describedby="sg-phone-error" className={inputCls} />
          </Field>
        </div>
      </Block>

      <Block title="Sun mark, lock-ups, dawn rule, flag" mist>
        <div className="flex flex-wrap items-end gap-10">
          <SunMark size={160} color="var(--navy)" />
          <SunMark size={160} color="var(--gold)" barColor="var(--navy)" />
          <div className="rounded-[var(--radius-card)] bg-dawn p-6">
            <SunMark size={160} />
          </div>
          <FlagBadge />
        </div>
        <div className="mt-12 flex flex-wrap items-center gap-12">
          <AffeyLockup variant="full" />
          <AffeyLockup variant="compact" />
          <AffeyLockup variant="stacked" />
        </div>
        <div className="mt-12 space-y-4">
          <DawnRule height={6} />
          <DawnRule variant="short" className="w-6" />
          <DawnRule variant="short" className="w-16" />
        </div>
      </Block>

      <Block title="Portrait arch and icons">
        <div className="flex flex-wrap items-end gap-12">
          <DawnArch alt="Portrait of Mohamed Abdi Affey." sizes="280px" className="w-[17.5rem]" />
          <ul className="flex flex-wrap gap-4 text-navy">
            {icons.map((n) => (
              <li key={n} className="grid size-14 place-items-center rounded-full bg-mist" title={n}>
                <Icon name={n} />
              </li>
            ))}
          </ul>
        </div>
      </Block>
    </>
  );
}

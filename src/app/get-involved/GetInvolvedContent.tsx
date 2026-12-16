"use client";

import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Kicker } from "@/components/ui/SectionHead";
import { Icon } from "@/components/ui/Icon";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { DonateWidget } from "@/components/forms/DonateWidget";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PRESENTATION_MODE } from "@/lib/site";

/** Volunteer and donate. The #donate and #volunteer anchors are kept. */
export function GetInvolvedContent() {
  const { t } = useLanguage();
  const g = t.ui.getInvolved;
  const d = t.dawn;

  return (
    <>
      <PageHero kicker={g.kicker} title={g.title} intro={g.intro}>
        <div className="flex flex-wrap gap-2">
          <a href="#donate" className="inline-flex min-h-11 items-center rounded-pill bg-mist px-5 font-semibold text-navy hover:bg-mist-2">
            {d.getInvolved.donateAnchor}
          </a>
          <a href="#volunteer" className="inline-flex min-h-11 items-center rounded-pill bg-mist px-5 font-semibold text-navy hover:bg-mist-2">
            {d.getInvolved.volunteerAnchor}
          </a>
        </div>
      </PageHero>

      <section id="donate" className="scroll-mt-32 bg-mist py-section">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <Kicker>{g.donateKicker}</Kicker>
            <h2 data-reveal className="mt-5 text-h2">
              {g.donateHeading}
            </h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lead text-muted">
              {PRESENTATION_MODE ? t.dawn.presentation.donateBody : g.donateBody}
            </p>
            <div data-reveal className="mt-8 rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-rule">
              <p className="font-semibold text-navy">{g.transparencyTitle}</p>
              <p className="mt-2 text-muted">{PRESENTATION_MODE ? t.dawn.presentation.transparencyBody : g.transparencyBody}</p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <DonateWidget />
          </div>
        </Container>
      </section>

      <section id="volunteer" className="scroll-mt-32 bg-paper py-section">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-x-12">
          <div className="lg:col-span-5">
            <Kicker>{g.volunteerKicker}</Kicker>
            <h2 data-reveal className="mt-5 text-h2">
              {g.volunteerHeading}
            </h2>
            <p data-reveal className="mt-5 max-w-[52ch] text-lead text-muted">
              {g.volunteerBody}
            </p>
            <ul data-reveal className="mt-8 space-y-3">
              {g.volunteerBullets.map((x) => (
                <li key={x} className="flex items-start gap-3 text-ink">
                  <Icon name="check" size={22} className="text-plum" />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <VolunteerForm />
          </div>
        </Container>
      </section>
    </>
  );
}

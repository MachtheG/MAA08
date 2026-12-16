"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { DraftNote, StatusBadge } from "@/components/ui/Status";
import { WajirMap } from "@/components/wards/WajirMap";
import { RAY_ANGLES, RAY_PATH, SUN, rayTransform } from "@/components/brand/SunMark";
import { useContent } from "@/content/useContent";
import { localFocus } from "@/content/notes";
import { wajirImages } from "@/content/imagery";
import { useLanguage } from "@/i18n/LanguageProvider";
import { CONSTITUENCY_ORDER, PRESENTATION_MODE } from "@/lib/site";

/**
 * "Wajir's Six Constituencies" (route kept at /wards). A "Find your
 * constituency" selector drives the map and highlights the matching card;
 * each card is keyed to its ray of the sun mark.
 *
 * Ward lists: none exist in the repo, so none are shown and none have been
 * invented. CONFIRM: supply the ward list for each constituency.
 */
export function WardsContent() {
  const { t } = useLanguage();
  const { constituencies } = useContent();
  const d = t.dawn.constituencies;
  const [selected, setSelected] = useState<string>("wajir-east");
  const nf = new Intl.NumberFormat("en-KE");

  const ordered = CONSTITUENCY_ORDER.map((id) => constituencies.find((c) => c.id === id)).filter((c) => c !== undefined);
  const names = Object.fromEntries(constituencies.map((c) => [c.id, c.name]));

  // Arriving from a ray ("/wards#tarbaj") selects that constituency.
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if ((CONSTITUENCY_ORDER as readonly string[]).includes(id)) setSelected(id);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const choose = (id: string) => {
    setSelected(id);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <>
      <PageHero kicker={d.kicker} title={d.title} intro={d.intro} image={{ src: wajirImages.rooftops.src, alt: wajirImages.rooftops.alt }} />

      <section id="find" aria-labelledby="find-title" className="scroll-mt-32 bg-mist py-section">
        <Container className="grid items-center gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="find-title" className="text-h2">
              {d.find}
            </h2>
            <label htmlFor="constituency" className="mt-8 block font-semibold text-ink">
              {d.findLabel}
            </label>
            <div className="relative mt-2 max-w-md">
              <select
                id="constituency"
                value={selected}
                onChange={(e) => choose(e.target.value)}
                className="min-h-14 w-full appearance-none rounded-[var(--radius-input)] border border-field bg-paper pl-4 pr-12 text-[1.0625rem] text-ink"
              >
                {ordered.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-navy">
                <path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="mt-4 text-small text-muted">{PRESENTATION_MODE ? t.dawn.presentation.mapCaption : t.ui.wards.mapCaption}</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <WajirMap names={names} selected={selected} onSelect={choose} label={t.ui.wards.mapAria} hqLabel={t.ui.wards.hqLabel} />
            <p className="mt-4 flex items-center justify-center gap-2 text-small text-muted">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-sunrise" />
              {t.ui.wards.hqLabel}
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-paper py-section">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {ordered.map((c, i) => {
              const on = c.id === selected;
              return (
                <li
                  key={c.id}
                  id={c.id}
                  data-reveal
                  style={{ "--reveal-delay": `${(i % 3) * 70}ms` } as CSSProperties}
                  className={`scroll-mt-32 rounded-[var(--radius-card)] bg-mist p-7 transition-shadow duration-300 sm:p-8 ${
                    on ? "shadow-md outline outline-2 outline-offset-0 outline-navy" : ""
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="kicker">
                        {d.ray} {i + 1} / 6
                      </p>
                      <h3 className="mt-3 text-h3">{c.name}</h3>
                    </div>
                    <RayIcon index={i} />
                  </div>
                  <StatusBadge status={c.status} className="mt-3" />

                  {/* CONFIRM: population and registered voters (Wajir North and
                      Wajir South show identical figures in the source data). */}
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-6">
                    <div>
                      <dt className="text-small text-muted">{d.population}</dt>
                      <dd className="mt-1 font-display text-[1.5rem] font-bold leading-none text-navy tabular">{nf.format(c.population)}</dd>
                    </div>
                    <div>
                      <dt className="text-small text-muted">{d.voters}</dt>
                      <dd className="mt-1 font-display text-[1.5rem] font-bold leading-none text-navy tabular">{nf.format(c.voters)}</dd>
                    </div>
                  </dl>

                  <p className="mt-6 text-small font-semibold text-ink">{d.priorities}</p>
                  <p className="mt-1 text-muted">{localFocus(c.note)}</p>

                  <DraftNote className="mt-6 !bg-paper">
                    {d.wardsPending}
                  </DraftNote>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
    </>
  );
}

/** The sun mark with only this constituency's ray lit. */
function RayIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${SUN.w} ${SUN.h}`} width={64} height={(64 * SUN.h) / SUN.w} className="shrink-0 overflow-visible">
      {RAY_ANGLES.map((a, i) => (
        <path key={a} d={RAY_PATH} transform={rayTransform(a)} fill={i === index ? "var(--sunrise)" : "var(--field)"} fillOpacity={i === index ? 1 : 0.3} />
      ))}
      <path d={`M ${SUN.cx - SUN.disc} ${SUN.cy} A ${SUN.disc} ${SUN.disc} 0 0 1 ${SUN.cx + SUN.disc} ${SUN.cy} Z`} fill="var(--gold)" />
      <rect x="4" y={SUN.cy + 2} width="112" height="6" rx="3" fill="var(--navy)" />
    </svg>
  );
}

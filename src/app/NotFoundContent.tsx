"use client";

import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Kicker } from "@/components/ui/SectionHead";
import { RAY_ANGLES, RAY_PATH, SUN, rayTransform } from "@/components/brand/SunMark";
import { useLanguage } from "@/i18n/LanguageProvider";

/** On-brand 404: the sun still below the horizon. */
export function NotFoundContent() {
  const { t } = useLanguage();
  const d = t.dawn.notFound;
  return (
    <section className="bg-paper py-section">
      <Container className="flex flex-col items-center text-center">
        <svg viewBox={`0 0 ${SUN.w} ${SUN.h + 20}`} width="220" aria-hidden="true" className="h-auto overflow-hidden">
          <defs>
            <clipPath id="below-horizon">
              <rect x="0" y={SUN.cy + 2} width={SUN.w} height="40" />
            </clipPath>
          </defs>
          {/* Sun and rays sit below the bar: only the lower edge of the disc shows. */}
          <g clipPath="url(#below-horizon)" transform="translate(0 30)" fill="var(--first-light)">
            {RAY_ANGLES.map((a) => (
              <path key={a} d={RAY_PATH} transform={rayTransform(a)} />
            ))}
            <path d={`M ${SUN.cx - SUN.disc} ${SUN.cy} A ${SUN.disc} ${SUN.disc} 0 0 1 ${SUN.cx + SUN.disc} ${SUN.cy} Z`} />
          </g>
          <rect x="4" y={SUN.cy + 2} width="112" height="6" rx="3" fill="var(--navy)" />
        </svg>
        <Kicker className="mt-10">{d.kicker}</Kicker>
        <h1 className="mt-5 max-w-[18ch] text-h1">{d.title}</h1>
        <p className="mt-6 max-w-[52ch] text-lead text-muted">{d.body}</p>
        <div className="mt-9">
          <Button href="/" variant="primary" size="lg" arrow>
            {d.home}
          </Button>
        </div>
      </Container>
    </section>
  );
}

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { DawnArch } from "@/components/brand/DawnArch";
import { DawnRule } from "@/components/brand/DawnRule";
import { Container } from "./Container";
import { Kicker } from "./SectionHead";

/**
 * Interior-page opener, the same on every page: white ground, kicker, H1,
 * a one-line intro and a short dawn rule — with an optional small arch
 * portrait or a rounded photograph on the right.
 */
export function PageHero({
  kicker,
  title,
  intro,
  arch,
  image,
  children,
}: {
  kicker: string;
  title: ReactNode;
  intro?: ReactNode;
  /** Small dawn-arch portrait, with its alt text. */
  arch?: { alt: string };
  /** A rounded photograph instead of the arch. */
  image?: { src: string; alt: string; position?: string };
  children?: ReactNode;
}) {
  const aside = arch || image;
  return (
    <section className="bg-paper">
      <Container
        className={`grid items-end gap-x-12 gap-y-10 pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20 ${aside ? "lg:grid-cols-12" : ""}`}
      >
        <div className={aside ? "lg:col-span-7" : "max-w-[60rem]"}>
          <Kicker className="enter">{kicker}</Kicker>
          <h1
            className={`enter mt-6 text-h1 ${aside ? "lg:text-[clamp(2.75rem,0.6rem+4.4vw,4rem)]" : ""}`}
            style={{ "--enter-delay": "60ms" } as CSSProperties}
          >
            {title}
          </h1>
          {intro && (
            <p className="enter mt-6 max-w-[58ch] text-lead text-muted" style={{ "--enter-delay": "120ms" } as CSSProperties}>
              {intro}
            </p>
          )}
          <DawnRule variant="short" className="enter mt-9 w-16" />
          {children && <div className="mt-9">{children}</div>}
        </div>

        {arch && (
          <div className="enter hidden lg:col-span-4 lg:col-start-9 lg:block" style={{ "--enter-delay": "160ms" } as CSSProperties}>
            <DawnArch alt={arch.alt} priority sizes="(min-width: 1024px) 26vw, 1px" className="ml-auto w-full max-w-[19rem]" />
          </div>
        )}

        {image && (
          <div
            className="enter relative aspect-[4/3] overflow-hidden rounded-[var(--radius-media)] bg-mist lg:col-span-5 lg:col-start-8"
            style={{ "--enter-delay": "160ms" } as CSSProperties}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority
              quality={72}
              sizes="(min-width: 1024px) 34vw, 92vw"
              className="object-cover"
              style={{ objectPosition: image.position ?? "50% 50%" }}
            />
          </div>
        )}
      </Container>
    </section>
  );
}

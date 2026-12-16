import type { Metadata, Viewport } from "next";
import { ViewTransition } from "react";
import { Instrument_Sans, Unbounded } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/i18n/LanguageProvider";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SkipLink } from "@/components/SkipLink";
import { LocalizedTitle } from "@/components/LocalizedTitle";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { fillCountdown } from "@/lib/election";
import { SITE_NAME, SITE_URL } from "@/lib/site";

// Unbounded: names, headlines, slogans, big numbers and the wordmark.
const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  weight: "variable",
  display: "swap",
});

// Instrument Sans: body, nav, labels, buttons, forms and captions.
const instrument = Instrument_Sans({
  variable: "--font-instrument",
  subsets: ["latin", "latin-ext"],
  weight: "variable",
  display: "swap",
});

const description =
  "Hon. Amb. Mohamed Abdi Affey for Governor of Wajir County, 2027. A New Dawn for Wajir — three decades of public service, now for home.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `A New Dawn for Wajir · ${SITE_NAME}`,
    template: `%s · ${SITE_NAME}`,
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    title: `A New Dawn for Wajir · ${SITE_NAME}`,
    description,
    locale: "en_KE",
    alternateLocale: ["sw_KE", "so_KE"],
  },
  twitter: {
    card: "summary_large_image",
    title: `A New Dawn for Wajir · ${SITE_NAME}`,
    description,
    // CONFIRM: add `site` / `creator` once the campaign's X handle is confirmed.
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
  themeColor: "#ffffff",
  colorScheme: "light",
};

// Runs before first paint. Motion is opt-in: without JavaScript, or with
// reduced motion requested, every element simply renders in place.
const motionFlag = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.setAttribute('data-motion','')}catch(e){}`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: "Mohamed Abdi Affey",
      honorificPrefix: "Hon. Amb.",
      birthDate: "1968",
      birthPlace: { "@type": "Place", name: "Wajir County, Kenya" },
      nationality: "Kenyan",
      knowsLanguage: ["so", "en", "sw"],
      alumniOf: [
        { "@type": "CollegeOrUniversity", name: "University of Nairobi" },
        { "@type": "CollegeOrUniversity", name: "Kenyatta University" },
      ],
      image: `${SITE_URL}/images/affey-portrait.webp`,
      sameAs: ["https://en.wikipedia.org/wiki/Mohamed_Abdi_Affey"],
      url: SITE_URL,
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#campaign`,
      name: "Mohamed Abdi Affey Campaign",
      alternateName: SITE_NAME,
      slogan: "A New Dawn for Wajir.",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      founder: { "@id": `${SITE_URL}/#person` },
      areaServed: { "@type": "AdministrativeArea", name: "Wajir County, Kenya" },
      // CONFIRM: add the campaign's social profiles here (sameAs) once confirmed.
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${unbounded.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlag }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="flex min-h-dvh flex-col overflow-x-clip">
        <LanguageProvider>
          <LocalizedTitle />
          <SkipLink />
          <SiteHeader />
          <script dangerouslySetInnerHTML={{ __html: fillCountdown }} />
          <main id="main" className="flex-1">
            <ViewTransition default="page-fade">{children}</ViewTransition>
          </main>
          <SiteFooter />
          <RevealObserver />
        </LanguageProvider>
      </body>
    </html>
  );
}

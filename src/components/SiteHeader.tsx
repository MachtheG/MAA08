"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { navRoutes } from "@/lib/nav";
import { AffeyLockup } from "./brand/AffeyLockup";
import { DawnRule } from "./brand/DawnRule";
import { LanguageToggle } from "./LanguageToggle";
import { UtilityBar } from "./UtilityBar";
import { buttonClass } from "./ui/Button";
import { Icon } from "./ui/Icon";

/**
 * The utility bar scrolls away; the white header below it is sticky, with a
 * hairline that appears only once the page has scrolled. Below xl the
 * navigation moves into a full-screen <dialog>, which traps focus and
 * closes on Escape natively.
 */
export function SiteHeader() {
  const { t } = useLanguage();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 44);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const openMenu = () => dialogRef.current?.showModal();
  const closeMenu = () => dialogRef.current?.close();

  const links = navRoutes.map((r) => ({
    href: r.href,
    label: t.dawn.nav[r.key],
    active: pathname === r.href || pathname.startsWith(`${r.href}/`),
  }));
  const l = t.dawn.lockup;

  return (
    <>
      <UtilityBar />
      <header
        className={`sticky top-0 z-50 border-b bg-paper/90 backdrop-blur-md transition-[border-color,box-shadow] duration-(--duration-quick) supports-[backdrop-filter]:bg-paper/85 ${
          scrolled ? "border-rule shadow-sm" : "border-transparent"
        }`}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-page items-center justify-between gap-3 px-safe sm:gap-6">
          <Link href="/" className="shrink-0 rounded-[0.5rem] py-2">
            <AffeyLockup variant="compact" compactLine={l.compactLine} />
            <span className="sr-only"> — {t.nav.home}</span>
          </Link>

          <nav aria-label={t.dawn.a11y.primaryNav} className="hidden xl:block">
            <ul className="flex items-center gap-1">
              {links.filter((link) => link.href !== "/get-involved").map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={link.active ? "page" : undefined}
                    className={`relative flex min-h-11 items-center whitespace-nowrap rounded-pill px-3 text-[0.9375rem] font-medium transition-colors ${
                      link.active ? "text-navy" : "text-ink/80 hover:text-navy"
                    }`}
                  >
                    {link.label}
                    {link.active && <DawnRule height={2} className="absolute inset-x-3 bottom-1.5 !w-auto" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/get-involved" className={buttonClass("outline", "md", "!min-h-11 !px-5 shrink-0 whitespace-nowrap max-lg:!hidden")}>
              {t.dawn.cta.involved}
            </Link>
            <Link href="/get-involved#donate" className={buttonClass("donate", "md", "!min-h-11 !px-5 shrink-0 whitespace-nowrap")}>
              {t.dawn.nav.donate}
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              className="inline-flex size-11 items-center justify-center rounded-pill bg-mist text-navy transition-colors hover:bg-mist-2 xl:hidden"
            >
              <Icon name="menu" />
              <span className="sr-only">{t.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialogRef}
        aria-label={t.nav.menu}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeMenu();
        }}
        onClose={() => menuButtonRef.current?.focus()}
        className="menu-sheet m-0 h-dvh max-h-none w-full max-w-none bg-paper p-0 text-ink"
      >
        <DawnRule height={5} />
        <div className="mx-auto flex min-h-[calc(100%-5px)] max-w-page flex-col px-safe pb-[max(2rem,env(safe-area-inset-bottom))] pt-[env(safe-area-inset-top)]">
          <div className="flex h-[4.5rem] items-center justify-between">
            <AffeyLockup variant="compact" compactLine={l.compactLine} />
            <button
              type="button"
              onClick={closeMenu}
              autoFocus
              className="inline-flex size-11 items-center justify-center rounded-pill bg-mist text-navy hover:bg-mist-2"
            >
              <Icon name="close" />
              <span className="sr-only">{t.nav.close}</span>
            </button>
          </div>

          <nav aria-label={t.dawn.a11y.mobileNav} className="mt-6 flex-1">
            <ul>
              {[{ href: "/", label: t.nav.home, active: pathname === "/" }, ...links].map((link) => (
                <li key={link.href} className="border-b border-rule">
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    aria-current={link.active ? "page" : undefined}
                    className={`flex min-h-16 items-center justify-between gap-4 py-3 text-[clamp(1.5rem,1.2rem+1.4vw,2rem)] font-medium leading-tight tracking-[-0.01em] ${
                      link.active ? "text-navy" : "text-ink hover:text-navy"
                    }`}
                  >
                    {link.label}
                    {link.active && <DawnRule variant="short" className="w-8" />}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 flex flex-col gap-4">
            <LanguageToggle size="lg" className="self-start" />
            <Link href="/get-involved#donate" onClick={closeMenu} className={buttonClass("donate", "lg", "w-full")}>
              {t.dawn.nav.donate}
            </Link>
          </div>
        </div>
      </dialog>
    </>
  );
}

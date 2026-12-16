import Link from "next/link";
import { type ReactNode } from "react";

/**
 * Buttons are pills. Decided once for the whole site:
 * - donate:   Sunrise fill, Night Ink text (6.8:1). Donate only.
 * - primary:  Affey Navy fill, white text (17.2:1).
 * - outline:  navy outline on white.
 * - link:     navy text with an arrow →  (tertiary).
 */
export type ButtonVariant = "donate" | "primary" | "outline" | "link";
type Size = "md" | "lg";

const base =
  // Labels stay on one line where they fit; on narrow phones a long label
  // (Kiswahili, Somali) wraps inside the pill instead of overflowing it.
  "group/btn inline-flex max-w-full items-center justify-center gap-2 rounded-pill py-2 text-center font-sans font-semibold leading-tight sm:whitespace-nowrap";

export const buttonVariants: Record<ButtonVariant, string> = {
  donate: "lift-1 bg-sunrise text-ink hover:bg-[color-mix(in_oklab,var(--sunrise)_90%,var(--first-light))]",
  primary: "lift-1 bg-navy text-white hover:bg-[color-mix(in_oklab,var(--navy)_88%,var(--plum))]",
  outline: "lift-1 border-[1.5px] border-navy bg-paper text-navy hover:bg-mist",
  link: "min-h-11 px-0 text-navy underline-offset-[0.3em] hover:text-plum hover:underline transition-colors",
};

export const buttonSizes: Record<Size, string> = {
  md: "min-h-12 px-6 text-[1rem]",
  lg: "min-h-14 px-6 text-[1.0625rem] sm:px-8",
};

export function buttonClass(variant: ButtonVariant = "primary", size: Size = "md", className = "") {
  return `${base} ${buttonVariants[variant]} ${variant === "link" ? "" : buttonSizes[size]} ${className}`;
}

export function Button({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  external = false,
  arrow,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: Size;
  className?: string;
  external?: boolean;
  /** Show the arrow. Defaults on for outline and link. */
  arrow?: boolean;
}) {
  const cls = buttonClass(variant, size, className);
  const showArrow = arrow ?? (variant === "link" || variant === "outline");
  const content = (
    <>
      {children}
      {showArrow && <Arrow />}
    </>
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

/** Drawn arrow that steps forward on hover (transform only). */
export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 transition-transform duration-(--duration-quick) ease-(--ease-out-quart) group-hover/btn:translate-x-0.5 group-hover:translate-x-0.5 ${className}`}
    >
      <path d="M3 9h11M10 4.5 14.5 9 10 13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

import { type ElementType, type ReactNode } from "react";

const widths = {
  default: "max-w-page",
  prose: "max-w-measure",
} as const;

/** The page frame: 1280px max, 24px side padding on phones, 40px from md. */
export function Container({
  children,
  as: As = "div",
  width = "default",
  className = "",
}: {
  children: ReactNode;
  as?: ElementType;
  width?: keyof typeof widths;
  className?: string;
}) {
  return <As className={`mx-auto w-full px-safe ${widths[width]} ${className}`}>{children}</As>;
}

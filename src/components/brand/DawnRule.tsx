/**
 * The dawn rule: the brand kit's closing stripe, in three equal parts —
 * Dusk Plum | Sunrise Orange | First Light. The site's signature divider.
 */
export function DawnRule({
  variant = "full",
  height = 4,
  className = "",
}: {
  /** full: spans its container. short: a 48px segment (24–64px via className). */
  variant?: "full" | "short";
  /** In px: 4–6 for dividers, 2 for the active-nav underline. */
  height?: number;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 overflow-hidden ${/(^|\s)!?w-/.test(className) ? "" : variant === "short" ? "w-12" : "w-full"} ${className}`}
      style={{ height }}
    >
      <span className="flex-1 bg-plum" />
      <span className="flex-1 bg-sunrise" />
      <span className="flex-1 bg-first-light" />
    </span>
  );
}

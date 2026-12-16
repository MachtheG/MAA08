/**
 * One outline icon family for the whole site: 24px grid, 1.5px stroke,
 * round caps and joins, drawn in currentColor (navy or plum).
 * Lucide is not a dependency of this repo, so the few icons needed are
 * drawn here in the same style rather than adding a package.
 */
const paths = {
  droplet: <path d="M12 3.5c3.2 4 5.5 7.1 5.5 10a5.5 5.5 0 0 1-11 0c0-2.9 2.3-6 5.5-10Z" />,
  herd: (
    <>
      <path d="M5 15.5V12c0-2.5 2-4.5 4.5-4.5h4c2 0 3.5 1.2 4.2 3l1.8.5v2.5l-2 .5v1.5" />
      <path d="M7 15.5v3M10 15.5v3M14.5 15.5v3M17.5 15.5v3M5 12l-1.5-1.5M9 7.5 8 5" />
    </>
  ),
  health: (
    <>
      <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10Z" />
      <path d="M12 9.5v5M9.5 12h5" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5c2.7-.8 5.3-.6 8 1.2 2.7-1.8 5.3-2 8-1.2V18c-2.7-.8-5.3-.6-8 1.2-2.7-1.8-5.3-2-8-1.2V5.5Z" />
      <path d="M12 6.7v12.5" />
    </>
  ),
  road: <path d="M8 3.5 4.5 20.5M16 3.5l3.5 17M12 5v2.5M12 10.5v3M12 16.5v3" />,
  peace: (
    <>
      <path d="M4.5 13.5 9 9l2 1.5 2-1.5 4.5 4.5M7 11.5l4.5 4.5a1.4 1.4 0 0 0 2-2M10 14.5l2 2a1.4 1.4 0 0 0 2-2l-1-1" />
      <path d="M3 12l1.5 1.5M21 12l-1.5 1.5" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.2" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  external: <path d="M14 4.5h5.5V10M19.5 4.5 11 13M17 14.5V19a.5.5 0 0 1-.5.5H5a.5.5 0 0 1-.5-.5V7.5A.5.5 0 0 1 5 7h4.5" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="2" />
      <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
    </>
  ),
  alert: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5v5.5M12 16.2v.3" />
    </>
  ),
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, size = 24, className = "", title }: { name: IconName; size?: number; className?: string; title?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      className={`shrink-0 ${className}`}
    >
      {paths[name]}
    </svg>
  );
}

/** Icon for each vision pillar, by id. */
export const pillarIcon: Record<string, IconName> = {
  water: "droplet",
  livestock: "herd",
  health: "health",
  education: "book",
  roads: "road",
  peace: "peace",
};

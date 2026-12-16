/**
 * The Kenyan flag as a small badge, beside the hashtag — as in the brand
 * kit. These are the national flag's own colours, the one place on the
 * site where colours outside the brand palette (including its green) are
 * correct: a flag may not be recoloured.
 */
const FLAG = { black: "#000000", red: "#bb0000", green: "#006600", white: "#ffffff" } as const;

export function FlagBadge({ className = "", title = "Flag of Kenya" }: { className?: string; title?: string }) {
  return (
    <span className={`inline-flex shrink-0 rounded-[4px] bg-white p-[2px] shadow-sm ring-1 ring-rule ${className}`}>
      <svg viewBox="0 0 30 20" width="27" height="18" role="img" aria-label={title} className="block rounded-[2px]">
        <rect width="30" height="20" fill={FLAG.white} />
        <rect width="30" height="6" fill={FLAG.black} />
        <rect y="7" width="30" height="6" fill={FLAG.red} />
        <rect y="14" width="30" height="6" fill={FLAG.green} />
        {/* Maasai shield and spears, simplified for 18px. */}
        <path d="M11.2 2.5 18.8 17.5M18.8 2.5 11.2 17.5" stroke={FLAG.white} strokeWidth="0.9" />
        <ellipse cx="15" cy="10" rx="2.6" ry="5.6" fill={FLAG.red} stroke={FLAG.white} strokeWidth="0.6" />
        <ellipse cx="15" cy="10" rx="0.9" ry="2.4" fill={FLAG.black} />
        <path d="M12.6 7.3h4.8M12.6 12.7h4.8" stroke={FLAG.white} strokeWidth="0.45" />
      </svg>
    </span>
  );
}

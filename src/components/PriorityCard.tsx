import Link from "next/link";
import { Arrow } from "@/components/ui/Button";
import { Icon, pillarIcon } from "@/components/ui/Icon";

/** A numbered priority card: white on mist, icon, number, title, summary, link. */
export function PriorityCard({
  id,
  number,
  title,
  summary,
  readMore,
}: {
  id: string;
  number: string;
  title: string;
  summary: string;
  readMore: string;
}) {
  return (
    <Link
      href={`/vision#${id}`}
      className="lift-2 group flex h-full flex-col rounded-[var(--radius-card)] bg-paper p-7 ring-1 ring-rule sm:p-8"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-12 place-items-center rounded-full bg-mist text-plum">
          <Icon name={pillarIcon[id] ?? "pin"} />
        </span>
        <span aria-hidden="true" className="font-display text-[2.5rem] font-bold leading-none tracking-[-0.02em] text-field tabular">
          {number}
        </span>
      </div>
      <h3 className="mt-8 text-h3">{title}</h3>
      <p className="mt-3 line-clamp-2 text-muted">{summary}</p>
      <span className="mt-auto inline-flex items-center gap-2 pt-7 font-semibold text-navy group-hover:text-plum">
        {readMore}
        <Arrow />
        <span className="sr-only">: {title}</span>
      </span>
    </Link>
  );
}

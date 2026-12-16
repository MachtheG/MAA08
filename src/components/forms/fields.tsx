import { type ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";

/** Inputs: mist fill, a 3:1 field edge, 14px radius, navy focus ring. */
export const inputCls =
  "min-h-13 w-full rounded-[var(--radius-input)] border border-field bg-mist px-4 py-3 text-[1.0625rem] text-ink transition-[border-color,background-color] duration-(--duration-quick) hover:bg-mist-2 focus-visible:bg-paper aria-[invalid=true]:border-plum aria-[invalid=true]:border-[1.5px]";

/** The same field on a mist card: white fill. */
export const inputOnMistCls = inputCls.replace("bg-mist", "bg-paper").replace("hover:bg-mist-2", "hover:bg-paper");

export function Field({
  label,
  htmlFor,
  required,
  requiredLabel,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  requiredLabel?: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 flex items-baseline justify-between gap-3 font-semibold text-ink">
        {label}
        {required && <span className="text-[0.75rem] font-medium text-muted">{requiredLabel}</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="mt-2 text-small text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-2 flex items-start gap-1.5 text-small font-medium text-plum">
          <Icon name="alert" size={18} className="mt-px" />
          {error}
        </p>
      )}
    </div>
  );
}

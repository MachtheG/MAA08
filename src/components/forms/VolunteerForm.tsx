"use client";

import { useRef, useState } from "react";
import { useContent } from "@/content/useContent";
import { useLanguage } from "@/i18n/LanguageProvider";
import { DraftNote } from "@/components/ui/Status";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Field, inputOnMistCls as inputCls } from "./fields";

type Errors = Partial<Record<"name" | "phone" | "email", string>>;

/** Kenyan mobile numbers: 07…, 01…, or +254 / 254 followed by 9 digits. */
const PHONE = /^(?:\+?254|0)(?:7|1)\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function VolunteerForm() {
  const { t } = useLanguage();
  const { constituencies } = useContent();
  const f = t.ui.volunteerForm;
  const v = t.dawn.form;
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const summaryRef = useRef<HTMLParagraphElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  function validate(data: FormData): Errors {
    const e: Errors = {};
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/[\s-]/g, "");
    const email = String(data.get("email") ?? "").trim();
    if (name.length < 2) e.name = v.nameError;
    if (!PHONE.test(phone)) e.phone = v.phoneError;
    if (email && !EMAIL.test(email)) e.email = v.emailError;
    return e;
  }

  function onBlur(field: keyof Errors, form: HTMLFormElement | null) {
    if (!form || !(field in errors)) return;
    const next = validate(new FormData(form));
    setErrors((prev) => ({ ...prev, [field]: next[field] }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const found = validate(new FormData(form));
    setErrors(found);
    const first = (Object.keys(found) as (keyof Errors)[])[0];
    if (first) {
      summaryRef.current?.focus();
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    // CONFIRM endpoint: no backend is connected. Nothing is sent or stored.
    // Wire this to the campaign's CRM / email service (with spam protection)
    // before launch, e.g. await fetch("/api/volunteer", { method: "POST", body }).
    await new Promise((r) => setTimeout(r, 450));
    setStatus("done");
    requestAnimationFrame(() => doneRef.current?.focus());
  }

  if (status === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[var(--radius-card)] bg-mist p-8 outline-none sm:p-12">
        <span className="grid size-14 place-items-center rounded-full bg-paper text-navy">
          <Icon name="check" size={28} />
        </span>
        <h3 className="mt-6 text-h3">{f.thanksHeading}</h3>
        <p className="mt-3 max-w-[52ch] text-muted">{v.successBody}</p>
        <DraftNote className="mt-6 !bg-paper">{f.demoNote}</DraftNote>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setErrors({});
          }}
          className={buttonClass("link", "md", "mt-6 underline")}
        >
          {f.submitAnother}
        </button>
      </div>
    );
  }

  const hasErrors = Object.values(errors).some(Boolean);
  const describe = (id: keyof Errors, hint?: boolean) =>
    errors[id] ? `v-${id}-error` : hint ? `v-${id}-hint` : undefined;

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-[var(--radius-card)] bg-mist p-6 sm:p-10">
      <p ref={summaryRef} tabIndex={-1} role="alert" className={`outline-none ${hasErrors ? "mb-6 rounded-[var(--radius-input)] bg-paper px-4 py-3 font-semibold text-plum" : "sr-only"}`}>
        {hasErrors ? v.summary : ""}
      </p>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label={f.fullName} htmlFor="v-name" required requiredLabel={v.required} error={errors.name}>
          <input
            id="v-name"
            name="name"
            type="text"
            autoComplete="name"
            aria-required="true"
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describe("name")}
            onBlur={(e) => onBlur("name", e.currentTarget.form)}
            className={inputCls}
          />
        </Field>
        <Field label={f.phone} htmlFor="v-phone" required requiredLabel={v.required} error={errors.phone} hint="0712 345 678">
          <input
            id="v-phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            aria-required="true"
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describe("phone", true)}
            onBlur={(e) => onBlur("phone", e.currentTarget.form)}
            className={`${inputCls} tabular`}
          />
        </Field>
        <Field label={f.email} htmlFor="v-email" error={errors.email}>
          <input
            id="v-email"
            name="email"
            type="email"
            autoComplete="email"
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describe("email")}
            onBlur={(e) => onBlur("email", e.currentTarget.form)}
            className={inputCls}
          />
        </Field>
        <Field label={f.constituency} htmlFor="v-ward">
          <select id="v-ward" name="ward" defaultValue="" className={`${inputCls} appearance-none`}>
            <option value="">{f.selectPlaceholder}</option>
            {constituencies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <fieldset className="mt-8">
        <legend className="font-semibold text-ink">{f.howHelp}</legend>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
          {f.interests.map((it) => (
            <label
              key={it}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-input)] bg-paper px-4 py-2.5 text-ink ring-1 ring-rule transition-shadow has-[:checked]:ring-[1.5px] has-[:checked]:ring-navy"
            >
              <input type="checkbox" name="interests" value={it} className="size-5 shrink-0 accent-[var(--navy)]" />
              <span className="min-w-0">{it}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <button type="submit" disabled={status === "sending"} className={buttonClass("primary", "lg", "mt-9 w-full disabled:opacity-70 sm:w-auto")}>
        {status === "sending" ? v.sending : f.submit}
      </button>
      <DraftNote className="mt-5 !bg-paper">{f.demoNote}</DraftNote>
    </form>
  );
}

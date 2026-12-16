"use client";

import { useState } from "react";
import { useLanguage } from "@/i18n/LanguageProvider";
import { PRESENTATION_MODE } from "@/lib/site";
import { DraftNote } from "@/components/ui/Status";
import { buttonClass } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Field, inputCls } from "./fields";

type Method = "mpesa" | "crypto";

const amounts = [200, 500, 1000, 2500, 5000];

/* CONFIRM: the Paybill and account numbers below were in the repo before this
   redesign and are unverified. Confirm the campaign's real M-Pesa details
   (and Kenyan campaign-finance compliance) before launch. */
const MPESA = { paybill: "008008", account: "MA-008", confirmed: false } as const;

/** While presenting, unconfirmed payment details are never shown: a short,
    honest card stands in until MPESA.confirmed is set. */
export function DonateWidget() {
  if (PRESENTATION_MODE && !MPESA.confirmed) return <DonateSoon />;
  return <DonateForm />;
}

function DonateSoon() {
  const { t } = useLanguage();
  const p = t.dawn.presentation;
  return (
    <div className="rounded-[var(--radius-card)] bg-paper p-8 ring-1 ring-rule sm:p-10">
      <p className="font-display text-h3 font-bold text-navy">{p.donateSoonTitle}</p>
      <p className="mt-4 max-w-[52ch] text-muted">{p.donateSoonBody}</p>
      <a href="#volunteer" className={buttonClass("primary", "md", "mt-8")}>
        {p.donateSoonCta} <span aria-hidden="true">→</span>
      </a>
    </div>
  );
}

function DonateForm() {
  const { t } = useLanguage();
  const d = t.ui.donate;
  const v = t.dawn.form;
  // Crypto has no wallet configured, so it is hidden while presenting.
  const methods: Method[] = PRESENTATION_MODE ? ["mpesa"] : ["mpesa", "crypto"];
  const [method, setMethod] = useState<Method>("mpesa");
  const [amount, setAmount] = useState<number>(500);
  const [custom, setCustom] = useState("");
  const [phoneError, setPhoneError] = useState<string>();
  const [done, setDone] = useState(false);
  const value = custom ? Number(custom) : amount;

  function sendPrompt(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const phone = String(new FormData(e.currentTarget).get("phone") ?? "").replace(/[\s-]/g, "");
    if (!/^(?:\+?254|0)(?:7|1)\d{8}$/.test(phone)) {
      setPhoneError(v.phoneError);
      e.currentTarget.querySelector<HTMLInputElement>("#mpesa-phone")?.focus();
      return;
    }
    setPhoneError(undefined);
    // CONFIRM endpoint: Safaricom Daraja STK push is not connected. Nothing is
    // charged; this only shows the experience.
    setDone(true);
  }

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-paper ring-1 ring-rule">
      {methods.length > 1 && (
        <div role="tablist" aria-label={d.methodAria} className="m-2 grid grid-cols-2 gap-1 rounded-pill bg-mist p-1">
          {methods.map((m) => (
            <button
              key={m}
              role="tab"
              type="button"
              aria-selected={method === m}
              onClick={() => setMethod(m)}
              className={`min-h-11 rounded-pill font-semibold transition-colors ${method === m ? "bg-paper text-navy shadow-sm" : "text-muted hover:text-navy"}`}
            >
              {m === "mpesa" ? d.mpesa : d.crypto}
            </button>
          ))}
        </div>
      )}

      <div className="p-6 sm:p-10">
        <fieldset>
          <legend className="font-semibold text-ink">{d.chooseAmount}</legend>
          <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {amounts.map((a) => {
              const on = !custom && amount === a;
              return (
                <button
                  key={a}
                  type="button"
                  onClick={() => {
                    setAmount(a);
                    setCustom("");
                  }}
                  aria-pressed={on}
                  className={`min-h-12 rounded-pill font-semibold tabular transition-[background-color,color,box-shadow] duration-(--duration-quick) ${
                    on ? "bg-navy text-white" : "bg-mist text-navy hover:bg-mist-2"
                  }`}
                >
                  {a.toLocaleString("en-KE")}
                </button>
              );
            })}
            <input
              type="number"
              min={1}
              inputMode="numeric"
              value={custom}
              onChange={(e) => setCustom(e.target.value)}
              placeholder={d.other}
              aria-label={d.customAria}
              className={`${inputCls} col-span-3 tabular sm:col-span-5`}
            />
          </div>
        </fieldset>

        {method === "mpesa" &&
          (done ? (
            <div role="status" className="mt-8 rounded-[var(--radius-input)] bg-mist p-6">
              <p className="flex items-center gap-2 font-semibold text-navy">
                <Icon name="check" /> {t.ui.volunteerForm.thanksHeading}
              </p>
              <p className="mt-2 text-muted">{d.stkNote}</p>
              <button type="button" onClick={() => setDone(false)} className={buttonClass("link", "md", "mt-2 underline")}>
                {t.ui.volunteerForm.submitAnother}
              </button>
            </div>
          ) : (
            <form noValidate onSubmit={sendPrompt} className="mt-8">
              <dl className="grid gap-4 rounded-[var(--radius-input)] bg-mist p-5 sm:grid-cols-2">
                <div>
                  <dt className="text-small text-muted">Paybill</dt>
                  <dd className="mt-1 font-display text-[1.25rem] font-bold text-navy tabular">{MPESA.paybill}</dd>
                </div>
                <div>
                  <dt className="text-small text-muted">Account</dt>
                  <dd className="mt-1 font-display text-[1.25rem] font-bold text-navy tabular">{MPESA.account}</dd>
                </div>
              </dl>
              <div className="mt-6">
                <Field label={d.mpesaPhone} htmlFor="mpesa-phone" error={phoneError} hint={d.mpesaPlaceholder}>
                  <input
                    id="mpesa-phone"
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    enterKeyHint="send"
                    aria-invalid={phoneError ? true : undefined}
                    aria-describedby={phoneError ? "mpesa-phone-error" : "mpesa-phone-hint"}
                    className={`${inputCls} tabular`}
                  />
                </Field>
              </div>
              <button type="submit" className={buttonClass("donate", "lg", "mt-5 w-full tabular")}>
                {d.stkPush} · KES {value.toLocaleString("en-KE")}
              </button>
              <p className="mt-3 text-small text-muted">{d.stkNote}</p>
            </form>
          ))}

        {method === "crypto" && (
          <div className="mt-8">
            <DraftNote>
              {d.cryptoAddress}: {d.notLiveTitle} {d.cryptoNote}
            </DraftNote>
          </div>
        )}

        <DraftNote className="mt-8">
          <strong className="font-semibold text-ink">{d.notLiveTitle}</strong> {d.notLiveBody}
        </DraftNote>
      </div>
    </div>
  );
}

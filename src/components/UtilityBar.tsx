"use client";

import { useLanguage } from "@/i18n/LanguageProvider";
import { HASHTAG } from "@/lib/site";
import { FlagBadge } from "./brand/FlagBadge";
import { Countdown } from "./ElectionCountdown";
import { LanguageToggle } from "./LanguageToggle";

/**
 * The slim mist bar above the header: election day and the live countdown
 * on the left; the hashtag, the flag and the language switch on the right.
 * Below lg the date drops; below md the hashtag; below 420px the minutes.
 */
export function UtilityBar() {
  const { t } = useLanguage();
  return (
    <aside aria-label={t.ui.countdown.label} className="bg-mist pt-[env(safe-area-inset-top)]">
      <div className="mx-auto flex h-11 max-w-page items-center justify-between gap-4 px-safe">
        <div className="flex min-w-0 items-center gap-4">
          <p className="hidden whitespace-nowrap text-[0.8125rem] font-semibold text-ink lg:block">
            <time dateTime="2027-08-10">{t.dawn.electionDay}</time>
          </p>
          <span aria-hidden="true" className="hidden h-4 w-px bg-rule lg:block" />
          <Countdown />
        </div>
        <div className="flex shrink-0 items-center gap-4">
          <p className="hidden items-center gap-2 text-[0.8125rem] font-semibold text-navy md:flex">
            {HASHTAG}
            <FlagBadge title={t.dawn.a11y.flag} />
          </p>
          <LanguageToggle />
        </div>
      </div>
    </aside>
  );
}

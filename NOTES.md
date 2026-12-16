# To confirm before launch

For the campaign team. Nothing on the site was invented: every item below is
something we could not verify, so it is either marked on the review build or
hidden in presentation mode. Each item names the file where the fix goes;
in the code the same spot carries a `CONFIRM` comment.

## Must resolve before launch

1. **Portrait.** The hero and page portraits use the arch image cropped from
   the brand kit PDF, with the dawn sky baked in. Please send a high-resolution
   transparent cut-out. `src/components/brand/DawnArch.tsx`
2. **Candidate photographs.** The Story and home photos are small originals
   (about 530px wide). Please confirm that they are cleared for use, and send
   larger files, captions and alt text. `src/content/imagery.ts`,
   `src/app/story/StoryContent.tsx`
3. **M-Pesa details.** The Paybill "008008" and account "MA-008" came with the
   old site and are not verified. Nothing is connected: there's no Daraja STK
   push yet, and the volunteer form sends nothing. In presentation mode the
   donate box says "M-Pesa giving opens soon" until the details are confirmed
   (set `confirmed: true`). Please also confirm Kenyan campaign-finance
   requirements. `src/components/forms/DonateWidget.tsx`, `VolunteerForm.tsx`
4. **County achievements.** The figures on the Record page (for example "40%
   fewer livestock losses" and "12 conflicts…") have no public source. They are
   hidden in presentation mode. `src/content/candidate.ts`
5. **Constituency figures.** Wajir North and Wajir South show identical
   population (130,070) and voter (27,636) numbers. Please check them against
   IEBC and KNBS data. `src/content/candidate.ts`
6. **Ward lists.** No ward names exist in the repo, and none were invented.
   Please supply the wards for each constituency. `src/app/wards/WardsContent.tsx`
7. **News.** The items are dated 2024 and include claims and an endorsement.
   Please replace them with current, sourced items. `src/content/candidate.ts`
8. **Vision targets.** Please confirm the numbers, for example 500 water points,
   3 marketing centres, 50 million shillings and 300 km of roads.
   `src/content/candidate.ts`
9. **Map boundaries** are traced from a county map. Please check them against
   official IEBC shapefiles. `src/components/wards/WajirMap.tsx`

## Should confirm

10. **Domain.** The site uses `https://maa-08.vercel.app` for canonical URLs,
    the sitemap and share images. Please change it to the campaign domain once
    it is registered. `src/lib/site.ts`
11. **Social handles and contact.** The footer shows no social links until the
    real handles are given. The X handle and the JSON-LD `sameAs` profiles are
    also pending. `src/components/SiteFooter.tsx`, `src/app/layout.tsx`
12. **"Wajir First, Always."** This now sits after the slogan "A New Dawn for
    Wajir." Please confirm you want to keep it as a secondary line.
    `src/content/candidate.ts`
13. **Translations.** The whole site now reads in Kiswahili and Somali
    (menus, every section, forms, footer, 404, screen-reader labels and the
    browser-tab titles). The Somali was rewritten in full: the earlier copy
    mixed in Kiswahili words and had serious mistranslations (for example,
    "the Somali refugee situation" had come out as "the situation of Somali
    ignorance"). **A native Somali speaker should still review it before
    launch.** The terms used are listed at the top of
    `src/content/candidate.so.ts`. New Kiswahili lines are marked
    `CONFIRM translation`. `src/i18n/dawn.ts`, `src/i18n/dictionaries.ts`,
    `src/content/candidate.so.ts`
14. **The slogan stays in English** in every language: "A NEW DAWN FOR
    WAJIR." with the kit's line "Waaberi Cusub · Our Vision, Our Future", as
    the brand kit sets them. Say if you want a Kiswahili or Somali version.

## Changed or removed (tell us if any should come back)

- **Review notices were removed**: "Ward list to be confirmed by the
  campaign." (each constituency card) and "Review draft — some content
  awaits campaign confirmation." (footer).
- **The "Today" milestone** now reads only "Candidate for Governor of Wajir
  County". The "[TBC] Confirm declaration date, party, running mate and
  platform" line and its "To confirm" badge are gone (in all three
  languages). The "[DRAFT framing]" prefix on the Story's last chapter was
  removed too.

- **The home pull quote** (attributed to "Anonymous", but to Affey in Somali)
  was removed: it couldn't be attributed. Please send a real, sourced quote to
  restore it.
- **A factual error was removed.** The Wajir East card said it was "Affey's
  former constituency (MP, 1997–2002)", but his seat was Wajir South
  (Wikipedia). It was removed in all three languages.
- **The coat of arms was removed.** County insignia could read as an official
  endorsement.
- **Photos dropped.** The Malaba Hill photo (very green) and the Wajir street
  photo (it shows a business's phone number and email) were dropped, along
  with the giraffes photo and the duotone "passport plates".
- **The record now cites sources.** Each national-record card links to its
  source (Wikipedia; Mzalendo for education).

## Worth considering

- **Polling information** ("Am I registered? Where do I vote?") would be the
  most useful tool for first-time voters.

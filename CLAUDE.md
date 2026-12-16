@AGENTS.md

# Affey for Governor 2027 — "A New Dawn" design system

The campaign site for Hon. Amb. Mohamed Abdi Affey, candidate for Governor of
Wajir County (election: Tue 10 August 2027). The brand kit "A New Dawn" is the
source of truth; where any skill, library default or older doc disagrees, the
kit wins. The previous "Envoy's Passport" / heritage-editorial system (sand,
cream, flag green, Prata) is retired: do not bring any of it back.

Live reference of everything below: `/styleguide` (noindex).

## Tokens (`src/styles/tokens.css`, mapped in `@theme inline`)

Tailwind's default palette is reset (`--color-*: initial`); only these exist.

| Token | Hex | Use |
|---|---|---|
| `paper` | #FFFFFF | Page and section surface |
| `mist` | #F3F3F3 | Alternate section surface, cards on white, utility bar, footer |
| `mist-2` | #F2F2F2 | Hover on mist |
| `rule` | #E7E6EC | Hairlines, card ring on mist |
| `field` | #8A889F | Form-field edges; large decorative numerals (≥ 24px only) |
| `ink` | #0A0830 | Body text, text on Sunrise |
| `navy` | #120B59 | Headings, primary buttons, links, focus ring |
| `plum` | #7A3F6E | Kickers, small accents, error text |
| `sunrise` | #E0823A | **Donate fill only**, always with `ink` text; dawn-rule segment |
| `first-light` | #FFD27A | Sun disc, selection; never text on white. No highlight or underline under "for Wajir." |
| `gold` | #D4A537 | Sun rays in the lock-up; never text |
| `muted` | #55536E | Secondary text |
| `--dawn` | `linear-gradient(180deg,#120B59 0%,#2A1A6B 35%,#7A3F6E 68%,#E0823A 100%)` | Portrait arch only (`bg-dawn`) |

Fonts: **Unbounded** (`font-display`, 600–900, never below 18px; 900 for
AFFEY) and **Instrument Sans** (`font-sans`, 400–700; body 17–18px, 1.6,
~68ch). No other font. Kicker: 13px, 600, uppercase, 0.18em, plum (`.kicker`),
plain as in the kit (no dash before it). The slogan is set in capitals, as
in the kit: "A NEW DAWN FOR WAJIR." Small details (countdown, index numbers)
use Instrument Sans so Unbounded never runs below 18px. Sun rays are uniform
round-ended bars; the portrait arch is plain dawn sky.
Type scale: `text-display`, `text-h1`, `text-h2`, `text-h3`, `text-lead`,
`text-body`, `text-small` (fluid clamps in `tokens.css`).

Shape and space: radius card 24 / media 28 / input 14 / pill buttons / arch
top 9999. 8px base; sections `py-section` (64–144px); max width 1280
(`max-w-page`), side padding `px-safe` (24 / 40px).

## Rules

- Surfaces are `paper` and `mist` only; sections alternate. No navy, plum,
  sunrise, gold or first-light section backgrounds, and no dark footer (the
  footer is mist with a `DawnRule` on top).
- Cards on white are mist with no border; cards on mist are white with a
  `ring-1 ring-rule` hairline.
- Buttons (`buttonClass` in `components/ui/Button.tsx`): `donate` (sunrise +
  ink), `primary` (navy + white), `outline` (navy ring), `link` (navy, →).
- Never: white on sunrise; sunrise, gold or first-light text on white; green
  of any shade (sole exception: the Kenyan flag in `FlagBadge`); glass,
  gradient blobs, neon, extra gradients; text in images.
- Shadows are soft and neutral (`shadow-sm/md/lg`).
- Motion: opt-in via `html[data-motion]` (set only when the user has not
  asked for reduced motion). Signature sun-rise < 900ms; reveals 12px fade-up
  once (`data-reveal`); no parallax. Everything must work with motion off.
- Brand assets live in `src/components/brand/`: `SunMark` (six rays, one per
  constituency, `data-constituency`), `AffeyLockup` (full / compact /
  stacked, live text), `DawnRule` (full / short), `DawnArch` (portrait).
- Content: never invent facts, figures, quotes, wards or endorsements. Mark
  anything unverified `// CONFIRM` in code. Draft-only UI (`StatusBadge`,
  `DraftNote`, crypto, county figures, unconfirmed payment details) must be
  hidden when `NEXT_PUBLIC_PRESENTATION_MODE=true` (`src/lib/site.ts`).
- i18n: every visible string exists in EN, SW and SO (`src/i18n/dictionaries.ts`,
  `src/i18n/dawn.ts`, `src/content/candidate*.ts`). Unsure translations carry
  `// CONFIRM translation`.

## Contrast (WCAG 2.2; AA needs 4.5 body, 3.0 large text and UI)

| Foreground | Background | Ratio | Result / use |
|---|---|---|---|
| ink | paper | 19.26 | AA body |
| ink | mist | 17.36 | AA body |
| ink | mist-2 | 17.20 | AA body |
| ink | sunrise | 6.81 | AA body (Donate button) |
| ink | first-light | 13.53 | AA body (selection) |
| navy | paper | 17.24 | AA body |
| navy | mist | 15.54 | AA body |
| navy | mist-2 | 15.40 | AA body |
| navy | rule | 13.90 | AA body |
| navy | first-light | 12.11 | AA body (not used for text) |
| navy | sunrise | 6.10 | AA body (hover states only) |
| white | navy | 17.24 | AA body (primary button, menu) |
| plum | paper | 7.60 | AA body (kickers, errors) |
| plum | mist | 6.85 | AA body |
| plum | mist-2 | 6.79 | AA body |
| muted | paper | 7.37 | AA body |
| muted | mist | 6.64 | AA body |
| muted | mist-2 | 6.58 | AA body |
| muted | rule | 5.94 | AA body |
| field | paper | 3.44 | AA large / UI only (field edges, big numerals) |
| field | mist | 3.10 | AA large / UI only |
| field | mist-2 | 3.07 | AA large / UI only |
| sunrise | paper | 2.83 | **Fail**: never text |
| gold | paper | 2.27 | **Fail**: never text |
| first-light | paper | 1.42 | **Fail**: never text |
| rule | paper | 1.24 | Decorative hairline only |

## Checks before shipping

`npm run lint`, `npm run build` (zero errors and warnings);
`node scripts/shoot.mjs <url> <out> "" 375,768,1280,1440 en,sw` (screenshots +
overflow log; run with `MSYS_NO_PATHCONV=1` in Git Bash);
`node scripts/overflow.mjs` for any page that overflows. axe (via
`@axe-core/playwright`) must report zero serious or critical issues.

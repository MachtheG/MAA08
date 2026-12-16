# Design — "A New Dawn"

The campaign site for Hon. Amb. Mohamed Abdi Affey, candidate for Governor of
Wajir County, 2027. It follows the brand kit "A New Dawn" exactly. Tokens,
rules and the contrast table live in `CLAUDE.md`; the live specimen is
`/styleguide`. This file explains the intent.

## The idea

A sunrise over a flat horizon. The sun mark has six rays, one for each of
Wajir's constituencies (Wajir West, Eldas, Wajir North, Tarbaj, Wajir East,
Wajir South, left to right), so "six rays, one county" is the logo itself.
Behind every portrait is the same dawn sky. Everywhere else the site is
white and quiet, so the sky and the orange Donate button carry the colour.

The tone is statesmanlike: a former minister, ambassador and envoy presenting a
record, not a start-up selling a product. Large confident type, plenty of
white space, sources on every claim, and no decoration that isn't the brand.

## Surfaces and colour

- Two surfaces only: white (`paper`) and `mist`. Sections alternate between
  them. No coloured or dark bands, and the footer is mist too.
- Navy carries text, headings and primary actions. Plum is the small voice:
  kickers and accents. Sunrise orange is reserved for Donate. First Light and
  Gold live in the sun mark and the dawn rule, never as text. The slogan
  "for Wajir." carries no highlight or underline.
- The dawn gradient appears only behind portraits (`DawnArch`).

## Type

Unbounded for names, headlines, numbers and the AFFEY wordmark (900 weight);
Instrument Sans for everything you read. Headlines are big and tight; body is
17–18px at 1.6 with a 68-character measure.

## Components

| Piece | Where | Notes |
|---|---|---|
| Utility bar | Top of every page | Election date, live countdown, #Affey2027 + flag, language switch. Mist. Scrolls away. |
| Header | Sticky | Compact lock-up, nav (xl+), Get involved, Donate, menu. Hairline appears after scroll. |
| Mobile menu | `<dialog>` | Large links, language switch, full-width Donate. Esc closes; focus returns. |
| Hero | Home | AFFEY lock-up, slogan (no underline), Somali line, Donate + Explore, dawn-arch portrait. |
| Six rays | Home | Interactive sun: each ray links to its constituency on `/wards`. |
| Timeline | Home, Story | Dated service record; vertical on phones, four-up on desktop. |
| Cards | Vision, News, Record | Mist on white, white with hairline on mist. 24px radius. |
| Page hero | Inner pages | White; kicker, H1, intro, short dawn rule, optional arch or photo. |
| Footer | Every page | Mist, dawn rule on top, full lock-up, three link columns, credits. |

## Motion

The signature is the sun rising: the disc lifts about 10px and the rays fan in
60ms apart, finishing under 900ms. Content fades up 12px once as it enters.
Buttons lift slightly on hover; countdown digits tick. Motion only runs when
the visitor hasn't asked for reduced motion, and nothing depends on it.

## Presentation mode

`NEXT_PUBLIC_PRESENTATION_MODE=true` hides every draft marker, "to confirm"
note, unsourced county figure, the crypto option and unconfirmed payment
details, so the site can be shown to the candidate's team without
placeholders. Review builds (the default) show them all.

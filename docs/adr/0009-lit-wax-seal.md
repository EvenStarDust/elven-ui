# 0009. The card's seals, paper and gilt are lit by SVG filters

- Status: Accepted
- Date: 2026-12-29

## Context

`Card` can arrive sealed in an envelope (`reveal="envelope"`) and can be
made of old paper (`frame`). The owner compared them against photographs of
real wax seals, handmade and torn paper, twine and gilded ornaments. Flat
SVG shapes with gradients looked drawn, not real: the wax had no depth and
the paper no tooth.

## Decision

- **The seal is a height map lit by a filter.** It is drawn in greys (white
  is high): a soft raised rim, a pressed hollow, a lip where the stamp met
  the wax and an embossed Evenstar. `feDiffuseLighting` and
  `feSpecularLighting` turn the heights into shade and highlights, and
  `feFlood` tints the result with `--elven-color-wax`, so the color comes
  from the theme. The greys are heights, not colors.
- **The paper is a filter on HTML elements.** Each piece of the envelope is
  a `div` cut to shape with `clip-path` and given `filter: url(#…)`: torn
  edges from `feDisplacementMap`, fibres and tooth from lit
  `feTurbulence`, and stains in `--elven-color-bark`. Because the filter
  works in the element's own pixels, the texture never stretches with the
  card's size.
- **Gilt is lit the same way.** The baroque ornament is drawn as heights and
  tinted with `--elven-color-ornament`. A drawing that has to point the
  other way is flipped inside the filter, never by transforming the
  filtered element, so the light keeps falling from the top left.
- **Old paper is the same in every theme.** Like `Parchment`, framed cards
  use `--elven-color-paper`, `--elven-color-paper-kraft` and the vellum
  tokens, and point the text tokens at the vellum ink inside the card.
- **Shadows go on a wrapper.** `clip-path` is applied after `filter`, so a
  drop shadow on a clipped element would be cut off. The flap and the
  bottom fold are wrapped in an element that casts the shadow.
- **The envelope is decoration only** (`aria-hidden`), shown only under
  `(hover: hover) and (forced-colors: none)`. Each card has its own filter
  ids from `useId`.

## Consequences

- The seal and the paper look close to the photographs and follow the
  theme, with no image assets and no new dependencies.
- Filters cost paint time. It is only paid by sealed cards, and only while
  the envelope is on screen; it is gone once the card is open.
- A sealed card takes focus (`tabIndex={0}`), since a keyboard user has no
  other way to open it.

# 0010. The switch is a candle, drawn in SVG with flame tokens

- Status: Accepted
- Date: 2026-12-30

## Context

The owner asked for a `Switch` outside the eight planned components. It had
to feel like a candle, not like a light: a flame that catches and slowly
grows when turned on and goes out with smoke when turned off. Four looks
were chosen from prototypes: a track with a flame for its thumb, a taper in
a candlestick, a lamp post with two lanterns and a wall lantern. A switch's
on state must be visible at 3:1 (WCAG 1.4.11), and a flame on light
parchment is not.

## Decision

- **One button, one prop.** `Switch` is a `<button role="switch"
  aria-checked>`, like `Toggle`, with no new dependency. The look is
  `variant` (`flame` by default, the only one that fits a line of text).
- **The flame is shared SVG.** Every look draws the same flame: a red-rimmed
  outer flame, a pale heart, a blue root and the wick inside, with radial
  gradients defined once per switch under a `useId` prefix. It grows from a
  point on the wick, then sways and breathes at two rhythms.
- **Colors are tokens set in CSS.** New semantic tokens `--elven-color-flame`,
  `-flame-light`, `-flame-core`, `-flame-rim` and `-flame-root` have the same
  value in every theme, like the paper tokens. SVG parts get their colors
  from classes, not attributes, so forced colors can replace them.
- **The rim carries the contrast.** The flame's outline is
  `--elven-color-flame-rim`, which keeps 3:1 against every background and on
  lit lantern glass; `themes.test.ts` checks it. In the `flame` look the
  thumb's position and the darker gilt edge also show the state.
- **Time is steps of `--elven-duration-slow`,** so reduced motion lights the
  flame at once; the sway, breath and smoke keyframes are switched off
  explicitly.

## Consequences

- Switch is larger than the other simple controls, because every look
  carries its drawing.
- `taper`, `lamppost` and `lantern` are taller than a line of text. They suit
  settings that stand on their own, not dense lists.
- A new look means a new drawing in `SwitchArt.tsx` that reuses `Flame`.

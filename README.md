# Elven UI

A Middle-earth themed, accessible React component library that looks like an
old film: parchment, sepia ink, gilt frames and gold leaf.

> 🚧 Work in progress. `0.1.0` is on the way.

## Themes

Themes are plain CSS. Set `data-elven-theme` on any element, and themes can be
nested.

- **Rivendell** (default): late autumn, warm ivory parchment and weathered rust
- **Lothlórien**: sunlit parchment and gold leaf
- **Mirkwood**: dark, ink black and firelight amber

Every text color meets WCAG AA contrast in every theme, and a test enforces it.

## Usage

```tsx
import '@evenstardust/elven-ui/styles.css'
import { Button } from '@evenstardust/elven-ui'

export function App() {
  return (
    <main data-elven-theme="lothlorien">
      <Button>Enter Imladris</Button>
    </main>
  )
}
```

All library styles live in the `elven` cascade layer, so your own CSS always
wins without `!important`.

The library loads no fonts of its own, with one tiny exception: password
fields draw their mask as a gilt star from a ~1 KB font built into
`styles.css` (set `--elven-font-password: var(--elven-font-body)` for the
browser's dots). It is designed for
[Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond)
(weights 500, 600 and 700) and falls back to system serifs without it.

## Button

```tsx
<Button variant="secondary" size="lg">Ask Elrond</Button>
<Button frame="vine">Walk in Lórien</Button>
<Button clickEffect="stardust">Make a wish</Button>
<Button loading>Send</Button>
<Button asChild><a href="/rivendell">Enter Imladris</a></Button>
```

| Prop          | Values                                                                | Default     |
| ------------- | --------------------------------------------------------------------- | ----------- |
| `variant`     | `primary` `secondary` `ghost` `danger`                                | `primary`   |
| `size`        | `sm` `md` `lg`                                                        | `md`        |
| `frame`       | `scooped` `pointed` `simple` `none` `vine` `gate`                     | `scooped`   |
| `vineLeaves`  | `mixed` `green` `gold`                                                | `mixed`     |
| `clickEffect` | `ripple` `stardust` `leaves` `signature` `bow` `velvet` `none`        | `ripple`, or `none` on `vine` and `gate` |
| `loading`     | `boolean`                                                             | `false`     |
| `loadingLabel`| `string`, announced while loading                                     | `'Loading'` |
| `asChild`     | `boolean`, renders the child element (such as a link) as the button   | `false`     |

Every animation respects `prefers-reduced-motion`.

## Input

A text field written on a ruled line, with its label, hint and error built
in. On focus the line turns to gold and a light runs along it.

```tsx
<Input label="Your name" hint="As written in the Red Book" />
<Input label="Your name" frame="box" error="The doors stay shut" />
<Input label="Your name" frame="box" labelPlacement="inside" />
<Input label="Secret word" type="password" />
<Input label="Search" type="search" startIcon={<SeeingStoneIcon />} />
<Input label="Rings" type="number" min={0} max={20} />
```

With `labelPlacement="inside"` the label rests in the empty field and rises
onto the line, or into a gap in the frame, letter by letter, on focus or once
the field has a value.

Every native `type` works. `password` gets a show/hide button and masks what
is typed with gilt stars, `search` a clear button and `number`
decrease/increase buttons; `controls={false}` turns the buttons off.
`className` and `style` go on the wrapper, everything else on the `<input>`.

## DatePicker and TimePicker

The browser's own date and time pickers cannot be themed, so these unroll
their own: a page of a medieval calendar on a scroll of parchment.

```tsx
<DatePicker label="Day of the council" defaultValue="2026-09-30" />
<DatePicker label="Day" min="2026-09-10" max="2026-10-05" numerals="roman" />
<TimePicker label="Hour of departure" defaultValue="09:30" minuteStep={15} />
```

Values are strings like the native inputs' (`YYYY-MM-DD`, `HH:MM`), reported
through `onValueChange` and submitted with forms under `name`. Click the month
to choose among months and years. Arrow keys move between days, Page Up and
Page Down between months. Everything is English by default; pass `locale` and
`labels` together to localise. For the manuscript look, load Uncial Antiqua
and IM Fell English alongside Cormorant Garamond.

## Select

A field that opens a linen banner of options. The banner drops from a wooden
rod with gilt knobs and is cut into a swallowtail; the chosen option is marked
with a red thread.

```tsx
<Select label="Realm" placeholder="Choose a realm" defaultValue="rivendell">
  <SelectItem value="rivendell">Rivendell</SelectItem>
  <SelectItem value="lothlorien">Lothlórien</SelectItem>
  <SelectItem value="moria" disabled>Khazad-dûm</SelectItem>
</Select>

<Select label="Dwelling" frame="box" name="dwelling">
  <SelectGroup label="Elves">
    <SelectItem value="rivendell">Rivendell</SelectItem>
  </SelectGroup>
  <SelectSeparator />
  <SelectGroup label="Dwarves">
    <SelectItem value="erebor">Erebor</SelectItem>
  </SelectGroup>
</Select>
```

| Prop            | Values                            | Default |
| --------------- | --------------------------------- | ------- |
| `value`         | `string` (controlled)             |         |
| `defaultValue`  | `string` (uncontrolled)           |         |
| `onValueChange` | `(value: string) => void`         |         |
| `size`          | `sm` `md` `lg`                    | `md`    |
| `frame`         | `line` `box`                      | `line`  |

The field takes `label`, `hint`, `error` and `placeholder`, and its two frames
match `Input`'s, so the two sit side by side in a form. `open`, `defaultOpen`
and `onOpenChange` control the banner. With `name` the value is submitted with
forms. `className` and `style` go on the wrapper, the ref on the field's
button.

It is built on Radix Select, so it keeps the native select's keyboard use:
Enter, Space or the arrow keys open it, the arrows move between options,
typing jumps to an option, and Escape closes it without a change. A long list
stops at the edge of the screen and scrolls, with an arrow at either end. Ink
on the linen and the red thread keep AA contrast in every theme; in
forced-colors mode the highlighted option takes the system highlight. When
reduced motion is preferred, the banner appears without unfurling.

## Dialog

A modal shaped as a gilt-engraved door. The dialog has no box of its own: it
takes the shape of the door, and the page shows between its parts. Its
engraving is lit from the threshold up as it opens, and the close seal, a
pair of crossed swords, crowns the end column.

```tsx
<Dialog>
  <DialogTrigger asChild>
    <Button>Answer the summons</Button>
  </DialogTrigger>
  <DialogContent frame="portal" size="md">
    <DialogTitle>The Council of Elrond</DialogTitle>
    <DialogDescription>Who will carry the burden south?</DialogDescription>
    <DialogClose asChild>
      <Button>I will take it</Button>
    </DialogClose>
  </DialogContent>
</Dialog>
```

`frame` picks the door: `arch`, a plain arched panel that leaves the most room
for content; `portal`, an arched doorway between fluted columns (the default);
or `grand`, the portal carved, with a fanlight, a crest and panelled leaves.
Narrow screens leave out the columns. It is a Radix Dialog underneath: focus
moves in and is kept there, Escape closes it and focus returns to the trigger.
It takes the theme of its trigger into the portal. Control it with `open` and
`onOpenChange`, and translate the seal's name with `closeLabel`.

## Tooltip

A short note in ink with a gilt edge and a gilt clasp pointing at its
trigger. It opens on hover after a short delay and at once on keyboard focus,
and closes with Escape.

```tsx
<Tooltip>
  <TooltipTrigger asChild>
    <Button variant="ghost" aria-label="Write a letter"><QuillIcon /></Button>
  </TooltipTrigger>
  <TooltipContent side="top" variant="ink">Write a letter</TooltipContent>
</Tooltip>
```

`variant` picks the note: `ink` (the default) is the inverse of the page and
stands out anywhere, `parchment` is the page's own surface in a double gilt
line, and `label` letters the parchment in small caps for a word or two.
`frame="scooped"` cuts a quarter circle from each corner, as on the scooped
buttons, with any of them.

A tip only adds to its trigger, so an icon-only trigger still needs its own
`aria-label`. Wrap a group of tooltips (or the whole app) in
`TooltipProvider` so that once one tip has opened, the next opens without
waiting. The tip takes the theme of its trigger into the portal.

## Badge

A short label stitched on a small patch with a gilt edge, for statuses,
counts and categories.

```tsx
<Badge>Sealed</Badge>
<Badge variant="warning" size="sm">Orcs near</Badge>
<Badge variant="danger" appearance="solid">Lost</Badge>
<Badge shape="shield">Sealed</Badge>
```

| Prop         | Values                                          | Default   |
| ------------ | ----------------------------------------------- | --------- |
| `variant`    | `neutral` `accent` `success` `warning` `danger` | `neutral` |
| `appearance` | `soft` (a pale tint) `solid` (the full tone)    | `soft`    |
| `shape`      | `ribbon` `shield` `round` `scalloped`           | `ribbon`  |
| `size`       | `sm` `md`                                       | `md`      |

Let the label say what it means on its own: the color only reinforces it.
`--elven-ornament-width: 0` removes the gilt edge and the stitching.

## Card

A sheet that groups related content: plain, or made of old paper.

```tsx
<Card>…</Card>
<Card frame="scroll">…</Card>
<Card reveal="envelope">…</Card>
```

| Prop     | Values                                                                                              | Default |
| -------- | --------------------------------------------------------------------------------------------------- | ------- |
| `frame`  | `plain` `twine` `bow` `gilt` `layered` `lace` `seal` `rubric` `scorched` `baroque` `scroll`         | `plain` |
| `reveal` | `none` `envelope`                                                                                   | `none`  |

The paper frames look the same in every theme, since old paper is old paper;
text on them takes the vellum ink, and their seals, ink and gilt come from the
theme. Each frame keeps room in its padding for its ornaments.

With `reveal="envelope"` the card arrives in an old envelope closed with a wax
seal. When it is hovered or focused, the seal cracks, the flap opens and the
envelope falls away. The card takes keyboard focus so it can be opened
without a mouse; pass `tabIndex={-1}` if something inside it is already
focusable. The envelope and the paper are decoration only: the content is
always read out, and in forced-colors mode the card is a plain bordered
sheet. On touch screens a sealed card is simply open.

## Toggle

A button that stays pressed until it is pressed again, such as Bold in a
toolbar. When pressed, a red bookmark ribbon drops from its top edge, or, with
`indicator="glow"`, the button is lit from below by soft candlelight that
fades when it is released.

```tsx
<Toggle>Keep</Toggle>
<Toggle pressed={bold} onPressedChange={setBold}>Bold</Toggle>
```

| Prop              | Values                         | Default |
| ----------------- | ------------------------------ | ------- |
| `pressed`         | `boolean` (controlled)         |         |
| `defaultPressed`  | `boolean` (uncontrolled)       | `false` |
| `onPressedChange` | `(pressed: boolean) => void`   |         |
| `indicator`       | `ribbon` `glow`                | `ribbon` |
| `size`            | `sm` `md` `lg`                 | `md`    |

It is a native `<button>` with `aria-pressed`, so Space and Enter toggle it
and assistive technology reads its state. Keep the label the same in both
states. Calling `event.preventDefault()` in `onClick` keeps it as it is. In
forced-colors mode the pressed state is the system highlight. The
candlelight stops flickering when reduced motion is preferred.

## Switch

A setting that is on or off and takes effect at once, such as "Show hidden
paths". Turned on, a candle flame catches on the wick and slowly grows;
turned off, it goes out with a wisp of smoke.

```tsx
<Switch>Lamplight</Switch>
<Switch checked={lit} onCheckedChange={setLit} variant="lantern">
  Porch lantern
</Switch>
```

| Prop              | Values                                  | Default |
| ----------------- | --------------------------------------- | ------- |
| `checked`         | `boolean` (controlled)                  |         |
| `defaultChecked`  | `boolean` (uncontrolled)                | `false` |
| `onCheckedChange` | `(checked: boolean) => void`            |         |
| `variant`         | `flame` `taper` `lamppost` `lantern`    | `flame` |

`flame` is a track that fills with warm light, with a flame for its thumb.
`taper` is a tall candle in a candlestick, `lamppost` an iron lamp post with
two lanterns and `lantern` a lantern on a wall bracket; these three are taller
than a line of text.

It is a native `<button>` with `role="switch"` and `aria-checked`, so Space
and Enter turn it on and off and assistive technology reads its state. Its
label is its children, or `aria-label` when it has none. Calling
`event.preventDefault()` in `onClick` keeps it as it is. The drawings are
decoration only. A lit flame has a red rim that keeps 3:1 contrast in every
theme, and in forced-colors mode it is the system highlight. When reduced
motion is preferred, the flame lights at once and does not flicker.

## Stack

Lays out its children in a column or a row, spaced by a step of the spacing
scale (`gap={4}` is `--elven-space-4`).

```tsx
<Stack gap={2}>…</Stack>
<Stack direction="row" align="center" justify="between">…</Stack>
<Stack separator>…</Stack>
<Stack asChild gap={2}><ul>…</ul></Stack>
```

| Prop        | Values                                         | Default   |
| ----------- | ---------------------------------------------- | --------- |
| `direction` | `column` `row`                                 | `column`  |
| `gap`       | `1` `2` `3` `4` `5` `6` `8`                    | `4`       |
| `align`     | `start` `center` `end` `stretch` `baseline`    | `stretch` |
| `justify`   | `start` `center` `end` `between`               | `start`   |
| `wrap`      | `boolean`                                      | `false`   |
| `separator` | `boolean`, a gilt rule with the Evenstar between the children | `false` |
| `asChild`   | `boolean`, renders the child element (such as a list) as the stack | `false` |

The separator is decorative and hidden from assistive technology, and
`--elven-ornament-width: 0` removes it. It is not drawn with `asChild`, since
the children then belong to the child element.

## Icons

A set of 56 icons in the same old-world style: thin outlines that take the
text color, each with one gold detail from the theme.

```tsx
import { QuillIcon, CloseIcon } from '@evenstardust/elven-ui'

<Button><QuillIcon /> Sign the letter</Button>
<Button variant="ghost" aria-label="Close"><CloseIcon /></Button>
<QuillIcon size={32} aria-label="Write a letter" />
```

Icons are `1em` by default and decorative (`aria-hidden`). Give an icon an
`aria-label` when it stands on its own. Unused icons are tree-shaken away.

## Development

```bash
pnpm install
pnpm storybook   # component playground
pnpm test        # unit tests
pnpm build       # library build → dist/
```

Architecture decisions are recorded in [`docs/adr`](docs/adr).

## License

MIT

# 0011. The select is a linen banner on Radix Select

- Status: Accepted
- Date: 2026-12-31

## Context

The owner asked for a `Select` after the eight planned components. A select
is hard to get right by hand: listbox roles, typeahead, keyboard movement,
focus return, scrolling a long list and staying on screen. The native
`<select>` cannot be themed once it opens. For the open list the owner chose
a hanging banner over the pickers' parchment scroll and a book index, in a
linen color over a dark green, a wax red and the theme's accent.

## Decision

- **Radix Select, pinned to 2.3.7.** It is the version whose internal
  packages (popper, portal, focus scope, dismissable layer) are the same as
  those `@radix-ui/react-dialog`, `-popover` and `-tooltip` already pull in,
  so almost nothing is bundled twice. Newer versions, 2.3.8 included, use
  newer internals, so the version is pinned exactly rather than with `~`.
- **Flat compound API.** `Select` renders the field and the banner;
  `SelectItem`, `SelectGroup` (with a `label` prop) and `SelectSeparator` go
  inside it. Radix's trigger, value, portal and viewport parts stay internal.
- **The field is Input's field.** Label, hint, error, `size` and the `line`
  and `box` frames, with the gilt line drawn on focus and while open, are
  copied from `Input.module.css`, because the field is a `<button>`, not an
  `<input>`, and cannot be an `Input`.
- **The banner is CSS only.** A rod with gilt knobs, and a linen cloth whose
  swallowtail is cut with `clip-path`, with padding so no option sits in the
  cut. It unfurls by animating the same polygon from the rod down.
- **Existing tokens.** Linen is `--elven-color-vellum`, its ink
  `--elven-color-vellum-ink`, the highlight `--elven-color-vellum-light` and
  the chosen option's thread `--elven-color-rubric`; all these pairs were
  already in `themes.test.ts`. The banner looks the same in every theme,
  like the pickers' parchment.
- **The banner takes the field's theme along,** as `PickerField` does,
  because Radix portals it to the end of `<body>`.

## Consequences

- A new runtime dependency. Upgrading it means moving every Radix package
  together, so their internals stay shared.
- The field's styles are duplicated from Input. A change to Input's frames
  has to be made in `Select.module.css` too.
- Radix Select removes the content at once on close, so the banner unfurls
  but does not roll back up.

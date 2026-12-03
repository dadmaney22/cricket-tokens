# IconButton

A square icon action, always labelled: reorder a row, replay a ball, the − and + of a stepper.

```jsx
<IconButton icon="play" label="Watch over 41 back" />
<IconButton icon="minus" label="Less" size="small" />
<IconButton icon="left" label="Back" variant="bordered" />
```

`label` is required and is bound to both `aria-label` and `title`. `quiet` (the default) has no outline until hovered, for an action inside a row and for the − and + of every stepper and slider, which the boards draw quiet (the user's decision, 2026-10-30; until then they were bordered); `bordered` keeps its outline, for a pair that stands alone in a band (the header band's history arrows). `regular` is `--icon-button-size` (24px), `small` is `--icon-button-size-small` (20px). `active` is the selected state. `className` is the composing part's hook for placing it (a close at the end of a row), never for its look. In the app: `Button.Arrow` (quiet) and `Button.Arrow.bordered`.

## Selection is exposed (K3, X-35)

`active` says `aria-pressed` both ways (`false` when inactive, so a reader hears a toggle); with no `active` the button is a plain action and says nothing. Proved by `tests/kit/selection.test.tsx`.

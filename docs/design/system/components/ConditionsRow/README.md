# ConditionsRow

The day's conditions in one line that opens the full reading. On Live it sits in the head of At the crease, beside Simple view. Every fact is a word; an icon only sits beside it.

```jsx
<ConditionsRow summary="Sunny, swing a little" open session="Day 2, afternoon" details={[["Ball", "14 overs old"], ["Sky", "Sunny"], ["Swing", "a little"], ["Seam", "a little"]]} note="Swing has picked up since lunch." />
```

**The reading is a Popover floating over the screen (review item 37, 2026-11-23).** Opened, it is the kit's Popover, drawn by Popover's own rules (`cm-popover`) as SearchResults is, so the look is one and no organism reaches sideways for another: titled *Conditions* with the `session` beside the title, the rows as KeyValues (the swing and the seam as words a bowler reads, "a little", "plenty", never a figure or a bar), then, when the game knows one, a `note` on what has moved since the last session. It is anchored `--space-2` under the row, `--conditions-popover-width` wide, and floats over the panels below: the card the row sits in keeps its height, nothing on the screen moves, and a card that clips its overflow does not cut it. This is the part's own behaviour; no screen draws the overlay.

## Keyboard

The button and its reading are a **disclosure with a non-modal dialog** (`aria-haspopup`, `aria-expanded`).

- **Enter or Space on the button** opens the reading (`onToggle`) and focus moves into it (to its Close button).
- **Escape**, the **Close** button, the **row's button again**, or a **click outside** calls `onToggle` to close it, and focus returns to the button.

Proved by `src/Cricket.Web/tests/kit/dialogs.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`.

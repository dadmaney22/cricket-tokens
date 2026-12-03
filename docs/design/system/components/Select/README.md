# Select

A dropdown, as a raised control or inline in a table row. Its open list is the game's own, floating over the page, not the operating system's (review items 2 and 37, the user's option B, 2026-11-23).

```jsx
<Select label="Format" options={["Tests", "ODIs", "T20Is"]} value={format} onChange={setFormat} />
<Select variant="inline" options={["All batters", "Right-handers", "Left-handers", "Tail"]} value="All batters" />
<Select label="Nationality" options={[{ value: "PAK", label: "Pakistan", mark: { roundel: "PAK" } }, ...]} />
<Select aria-label="Which innings" options={[{ value: "1", label: "Pakistan 1st innings", mark: { roundel: "PAK" }, sub: "In progress" }]} />
```

Two variants, closed. `regular` is raised rather than sunken, unlike TextField: a combo box is a control you press, and a text box is a hole you type into. `inline` is for a dropdown in a table cell: smaller and borderless until hovered, because a bordered control on twenty rows is twenty boxes and no data. A filter ("Format", "Period") is a regular Select, never plain text.

**The open list.** While it is open the control's border is the accent edge and its caret turns up. The list opens `--space-2` under the control, on `--surface-overlay` with the strong border and `--radius-medium`, at least the control's width and wider when an option needs it; an inline Select's list is at least `--select-inline-panel-width` wide and right-aligned to its cell. It floats over the page (fixed, measured from the control), so nothing in the layout moves and a card that clips its overflow does not cut it; with no room below it opens above. No shadow. At most `--select-panel-max-height` of options, then the list scrolls inside the panel.

**Options** are rows at the table size: hover raised, the option the keyboard is on ringed in `--focus-ring`, the chosen one on `--accent-selected-fill` at weight 600 with a check at its end. An option may carry a leading `mark` (a small Roundel for a country or a side, or an Icon), shown on the closed control too when chosen, and a `sub`, a short muted note at its right end ("In progress", "Not started").

**Search.** A list of more than ten options (or `searchable`) heads its panel with a search row, the search Icon then the typed text, and filters as the manager types; a shorter list still jumps to the first match as he types.

`onChange` is called with the chosen option's **value**, not a DOM event. `value` makes it controlled; `defaultValue` starts an uncontrolled one.

## Keyboard

The WAI-ARIA **select-only combobox**: the control is `role="combobox"` with `aria-expanded` and `aria-controls`; the list is `role="listbox"`, each option `role="option"` with `aria-selected`. Focus stays on the control and the option the keyboard is on is its `aria-activedescendant`.

- **Enter, Space, Alt+Down, Down or Up** open the list on the chosen option; **Home** and **End** open it at the first or the last.
- **Up and Down** move; **Home** and **End** jump; **Page Up** and **Page Down** move ten.
- **Typing** jumps to the first option that starts with what was typed (or filters, in a searchable list; Backspace takes a letter off).
- **Enter** (or Space, or Alt+Up) chooses and closes; **Escape** closes without changing; **Tab** chooses nothing, closes and moves on. A click outside closes.

Proved by `src/Cricket.Web/tests/kit/select.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation.

## Motion

The open list fades and drops a short way from the control (`--motion-rise` over `--duration-enter`). It closes at once.

# PickList

A library list: pick one item to edit beside it, such as the named fields on Tactics · Fields or the plans in Bowling instructions. Each item is the Button atom's `row`, and the selected one a row's selection, the key fill and 600, never an edge bar. Boards 10 to 11b add an accent edge to the open item (`md-pli.on`); a selection is a fill and only a warning keeps an edge (the user's rule of 2026-10-26), so that edge waits on the user's word. "Create new field" closes the list as a small bordered Button with a plus, so it reads as an action.

An item's `sub` sits **on the right** of its name ("Custom", "Team plan", "Out of this match"), as board 10's plans list sets it. `stacked` puts every sub under its name instead, for subs too long to share the line: the fields library's "Custom · overs 1–15, 81–90" (board 11).

```jsx
<PickList value="sh" items={[{ value: "sh", label: "Shaheen Shah Afridi", icon: "role-swing-bowler", sub: "Custom" }]} />
<PickList stacked value="nb" items={[{ value: "nb", label: "New ball, 3 slips", sub: "Custom, overs 1–15, 81–90" }]} createLabel="Create new field" />
```

**Match day (P2-07), sixth pass.** An item can lead with an `icon` (a `role-*` name, or a node), be marked `out` (injured: muted, its sub in the negative colour, still pickable to see why), and start a headed `group` ("Pace", "Spin").

**The item's label is the row's own text**, not a Text role: it takes the row's ink and weight from the row's state (secondary at rest, primary and 600 when selected, muted when `out`), and a role's tone would fix one ink over all three.

Parity round 3 (2026-10-30): the sub on the right, and `stacked`.

**A bound list (P2-10, Series, U4, 2026-11-03).** `option` makes the list a listbox with one tab stop: each item is the Button row's `option` (`role="option"`, `aria-selected`), each headed group a `role="group"` named by its heading, and the arrows, Home, End and type-ahead are the screen's. Series › Tables holds forty-odd competitions in four groups (Yours, World, Tours, Domestic); as a nav of buttons that was forty-odd tab stops. Without `option` the list is the nav it was. It draws the same either way.

## Keyboard

With `option` (the bound list; without it the list is a nav of buttons and every item is a tab stop, as buttons are):

The WAI-ARIA Authoring Practices' **listbox** pattern. The list is **one tab stop**: Tab lands on the picked item (the first when none is picked), and the next Tab leaves the list.

| Key | Does |
| --- | --- |
| Up, Down | Move focus to the previous or next option; focus moves, the choice does not |
| Home, End | Move focus to the first or last option |
| Enter, Space | Choose the option in focus |
| A letter | Moves to the next item whose label starts with the letters typed (the buffer clears after 0.7 s) |

The tab stop follows focus, so Shift+Tab from the list and Tab back return to where you were. A list does not wrap at its ends.

Headed groups are walked straight through: the arrows do not stop at a heading.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

The picked row's sub-line is drawn in the secondary ink (7.62:1 on the selection; the muted ink was 4.00:1), unless the row is `out`, which keeps its negative sub-line.

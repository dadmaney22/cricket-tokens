# ChartPanel

The frame for every Stats and Charts tab: the list of charts on the left under its CHARTS label (`label`, the Text atom's label role), the chosen chart, and its figures as a table directly under it, so a drawing is never the only way to read the numbers. The figures follow the chart rather than the panel's foot, so a short chart in a tall panel does not leave its table under an empty gap. Charts draw only what the ball stream holds. The list is a bound list: a listbox owning the one selection, each chart the Button row's `option` form.

```jsx
<ChartPanel charts={["Run rate", "Manhattan"]} value="Run rate" figures={<DataTable … />}>{chart}</ChartPanel>
```

**The chart's marks** are the panel's classes, so every chart in it draws one way: `ln` a side's line (the accent, 2 wide), `area` the shading under a lone line, `wkt` a wicket (the negative dot), `ax` the axis and grid, `tk` their figures. **A lone side's running total shades the area under its line** in the accent's subtle tint, down to the axis, as board 19's Runs and wickets draws it: the line is a total that builds, and the shading says so. Two sides' lines (the worm) take no area, since one would hide the other (parity round 3, 2026-10-30).

**P2-08 (2026-11-02): one stand, outside the panel.** A moment card (a wicket, a milestone) shows the stand it broke or built as **one row of the Partnerships chart**, drawn the chart's way and nowhere else: the wicket's ordinal, the first-named batter's runs in the accent, the second's in lime, extras in the run pip's grey, each segment's length its runs, 20 high with 2 corners, the stand's runs (balls) printed after it, and the chart's key line under it naming the two men with their runs (balls). Never a meter of its own: the same marks as the Stats tab, so the two cannot drift apart.

## Keyboard

The WAI-ARIA Authoring Practices' **listbox** pattern. The list is **one tab stop**: Tab lands on the chosen chart (the first when none is), and the next Tab leaves the list.

| Key | Does |
| --- | --- |
| Up, Down | Move focus to the previous or next option; focus moves, the choice does not |
| Home, End | Move focus to the first or last option |
| Enter, Space | Choose the option in focus |
| A letter | Moves to the next chart whose name starts with the letters typed (the buffer clears after 0.7 s) |

The tab stop follows focus, so Shift+Tab from the list and Tab back return to where you were. A list does not wrap at its ends.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

**Drawing the chart.** The chart itself is the SeriesChart part: lines, bars, horizontal bars and spans from the game's chart picture, drawn at the column's own width so its figures keep the token's size, with a key and a text alternative. Its marks are the ones listed above.

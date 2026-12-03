# DataTable

The workhorse: most screens in this application are a table.

```jsx
<DataTable
  sort={{ key: "ability", dir: "desc" }} onSort={setSort}
  selected={picked} focused="duckett" onSelect={toggle}
  columns={[
    { key: "name", label: "Player", render: r => <b>{r.name}</b> },
    { key: "role", label: "Role", render: r => <RoleGlyph archetype={r.archetype} /> },
    { key: "age", label: "Age", numeric: true, sortable: true },
    { key: "ability", label: "Ability", render: r => <StarRating value={r.ability} /> },
    { key: "avg", label: "Avg", numeric: true, render: r => <GradeMark value={r.avg} grade={r.band} /> },
  ]}
  rows={players} />
```

Sticky header, sortable columns, no stripes unless asked. Density comes from --row-height and --cell-pad-*, so a compact table is the same component under a [data-density=compact] ancestor. AT MOST THREE COLUMNS SHOULD CARRY A VISUAL ENCODING — the component will not enforce it, and that is the one rule here that needs a person looking at the screen.

**Match day (P2-07), sixth pass.** Rows may carry `state`: `"out"` (muted: out of the XI, dismissed), `"warn"` and `"neg"` (the warning and negative row fills: a doubt, an illegal fielder), `"strike"` (the striker's fill). A row with `divider: "Reserves"` is a group heading across the table. `stickyColumns` holds the first columns (order, number, name) while a wide scorecard scrolls sideways; `edge` runs the first and last cells to the card's edge. Every state is a fill; none is an edge bar.

**Match day (P2-07), seventh pass: the boards' table is the system's table.** The 50 match-day boards draw every table the kit's way (`k-tbl`, tightened on the canvas), and that is now how DataTable draws: **no stripes** (`zebra` is off by default), column heads in the **label style** (10.5, 600, uppercase, the label tracking) over a rule, **every row ruled in the border colour**, hover on the raised step. `dense` gives the boards' 5px rows for a table that must fit a side at 720. Rows: `state: "strike"` is the striker's row, the accent fading across it (never an edge); `"yet"` (yet to bat) and `"out"` are muted. A column with `note` is the quiet clipped "how out". `totals` is the bar under a scorecard (Extras, Total), `caption` the line under it (Fall of wickets). A player's name is a PlayerName.

**Phase G2 (2026-10-29): the collapsed-rows line.** A row `{ collapsed: "Nos. 1–2 and 6–11 hidden" }` stands for the rows a table has folded away: one muted caption across the table, ruled like a row and never selectable. The team sheet's swap (board 7) folds the eleven to the outgoing man's neighbours and says so with it.

**P2-08 (2026-11-02): column groups.** `groups: [{ label, span }]` puts a label over a run of columns, in column order: *This match* over O, M, R, W, Econ, Dots; *v Crawley* over Balls, Runs, Dots, Beaten; *Test career* over Wkts, Ave, Econ, SR. The label is a column head's own label style in a row above, with no rule under it, and each labelled group after the first column starts with a rule down the table. **One figure, one column**: a pair like *64 (112)* belongs in running text and titles, never in a cell. **No tag column**: what a tag would say on a choice (*Planned*, *Bowled over 14*, *Next in the order*, *Nightwatchman*) is the name's line, PlayerName's `sub`. A man who cannot be picked stays listed, muted, his reason that line. A question's table is `dense` and holds its name column with `stickyColumns` at the 1280 floor.

**P2-10 (2026-11-03): the divider row in the secondary ink.** Series draws its qualifying lines (*Out of the final places*, *Out, unless results change*) and Fixtures its *Today* with the divider row, so its words now mean something; the muted ink measured 4.23:1 on the row's raised fill in the dark theme, and the secondary is 8.06:1 (9.50 light). Its label style is unchanged.

**P3-01 (2026-11-03): muted ink on a selected row.** The muted ink measured 2.71:1 on the selection fill (`--accent-selected-fill` over the panel) in the dark theme, under 4.5:1, wherever a selected row carried it (Training's Load puts WorkloadGauge, whose caption is muted, in a selectable row). On a selected row it now takes the secondary ink, 5.16:1 dark and 7.74:1 light, as FeedRow's selection already does (U2-UI-9). One rule in `bundle.css`; the source is unchanged. In the app the selected row's `TableCell` does the same.

**P3-06 (2026-11-03): the reorder form.** Where the order *is* the decision (the academy's winter places, P3-06; a batting order, P2-07's team sheet and Tactics), `reorder={{ onMove, name }}` makes an ordered list of the table. A first column (**#**) holds the Icon atom's `grip`, a pointer's drag handle, and the row's place as a figure; a last column (**Move**) holds two quiet small IconButtons, *Move Zain Abbas up* and *Move Zain Abbas down*, the first row's up and the last row's down disabled and named for why (*already first*). **Alt+Up and Alt+Down** move the focused row (an ordered list's rows are focusable, one tab stop). **Dragging is never required** (WCAG 2.5.7): the buttons and the keys do everything the grip does. Every move is announced in a polite live region, *Zain Abbas, now 1st of 8*. Dividers and collapsed lines take no place; `onMove(from, to)` counts places from 0 and the screen passes the rows back in their new order. P2-07's boards drew a grip the system did not have (its `ds-audit.md`, *artifact first*); this is that grip, with the alternative the boards left out.

**Review items 23 and 30 (2026-11-23): the scorebook, every table.** The user chose option B, with edits. The head is a **raised band** (`--surface-raised`) over a **strong rule**, its labels in the **display face**, 700, at `--font-heading`, uppercase with the label tracking, **all in the primary ink**: no column's head brighter or dimmer than another's, and a sorted head is not lit (its caret says it). **Every figure column one weight and size** (the table size, tabular); names stay 600. Rows are ruled, unstriped, as before. `dense` keeps a smaller head (the caption size, still the display face, uppercase) so the team sheet and squad fit 1280 x 720. **Grouped heads** sit in the same raised band, their labels secondary at the caption size. Two optional additions: **`title`** and **`mark: { roundel }`**, what the first head cell says (the scorecard's *Batting* with the batting side's Roundel, *Bowling* with the fielding side's); and a column with an empty `label` and an **`srLabel`**, a head read but not seen (the dismissal column, *How out*). A `note` column is the secondary ink. **`totals`** is a raised strip over a strong rule: items on the left divided by strong rules, never a dot (*Overs 4.0 | Run rate 8.75*; *Extras 0 | Fall of wickets 1-0 (Alderton, 0.2)*, the fall's detail as the item's `note`), and the item marked `total` on the right, its value in the display face at `--font-title` (*Total 35/1*). Sort marks, the sticky head and the reorder grip work on the new band.

```jsx
<DataTable edge title="Batting" mark={{ roundel: "ENG" }}
  columns={[{ key: "name", label: "Batter" }, { key: "howOut", label: "", srLabel: "How out", note: true }, { key: "runs", label: "R", numeric: true }]}
  rows={batters}
  totals={[{ label: "Overs", value: "4.0" }, { label: "Run rate", value: "8.75" }, { label: "Total", value: "35/1", total: true }]}
  caption="Yet to bat: D Quenby, B Jeavons" />
```

## Keyboard

- **A sortable column's head** holds a button (the Button atom, drawn as the bare label it replaced): Tab reaches it, Enter or Space sorts. The `th` keeps its click, so a pointer still sorts from anywhere in the head, and it carries `aria-sort`.
- **Rows** take the keyboard only where they do something: with `onSelect` (a selectable table) or `reorder` (an ordered list). A table with neither is plain, with no tab stop in its body.

With rows that can be selected or moved the body is **one tab stop**, on the selected row (the focused one, else the first):

| Key | Does |
| --- | --- |
| Down, Up | The next or previous row |
| Home, End | The first or last row |
| Enter, Space | Select the row in focus |
| Alt+Up, Alt+Down | Move the row (the reorder form), as before |

The table is a table, not a grid: the keys move between rows, not cells. Interactive cells (a Select, a button in a column) keep their own Tab stops.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Selection's second signal (K3, X-35)

A selected row's plain-text cells are semibold as well as on the accent fill (a cell that renders its own Text, such as a PlayerName, keeps its own weight).

A divider or a collapsed line is keyed in its own namespace ("div:" and "gap:" before its id), so it never shares a key with the row after it.

## Motion

A row is followed by its `id`, which a screen gives as the thing the row stands for (a player's id, never his place). When a sort or a move changes the order each row glides from where it was to its new place over `--duration-move`; a row a filter adds fades in, and one it removes goes at once. The new order is the page's at once: the glide only shows the way there. The sort arrow turns. Selecting a row is colour only. In an ordered list, a dragged row is lifted onto the overlay surface with the accent's outline, and the rows it passes slide aside to make room; `reorder.onMove` is called only when it is dropped, and a drag that ends elsewhere changes nothing. Reduced motion: the rows jump and the dragged row keeps its outline.

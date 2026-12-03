# BallFeed

The balls of an over, newest first: the over and ball, a small Pip, and the commentary line. Each row selects its ball for Hawk-Eye; the selected row is a fill with no edge bar, and a wicket keeps its own tint. A summary row closes an over. Used for Last over on Live and the Commentary tab. A bound list: a listbox owning the one selection, each ball the Button row's `option` form.

```jsx
<BallFeed value="13.5" balls={[{ id: "13.6", over: "13.6", text: "Shaheen to Pope, left alone." }, { id: "13.5", over: "13.5", outcome: "wicket", text: "Through the gate. Bowled." }]} />
```

**P2-08 (2026-11-02): events and the matchup.** Two kinds of entry sit in the feed in order with the balls, neither selectable. An **`event`** is something between balls, on the raised step: the Icon in the pip's place, a title in 600 and one fact: *Bowling change · Chris Woakes, Pavilion End*, *Field change · Three slips and a gully*, *New ball*, *New batter · Mohammad Rizwan*, *Declared*, and the situation alerts (*One for five*, *Hat-trick ball*) that ScoreBand's tag also carries. The opposition's moves are events: nothing floats over the screen to announce them.

A **`matchup`** is a face-off under the event that made it: a bowling change sets the bowler against the striker, a new batter sets the bowler on against him. Two PlayerCard heads face each other, each its initials in the card's ring and its side's wash from its own edge (a card head is one of the wash's four surfaces), the name in the display face and one line of facts (*Right arm · Fast-medium · 8-2-21-2*; *Right · Opener · 43\* (94)*). Under them PlayerCard's figure strip, one figure a cell: this match between the two (Balls, Runs, Dots, Beaten, Edges, Out, SR). The foot names what the figures are and gives the batter's approach, or the plan against him when you bowl, as a PlanSource.

```jsx
<BallFeed balls={[
  { over: "47.0", event: { icon: "swap", title: "Bowling change", text: "Chris Woakes, Pavilion End" } },
  { matchup: { bowler: { name: "Chris Woakes", initials: "CW", team: "ENG", line: "Right arm, Fast-medium, 8-2-21-2" },
               batter: { name: "Abdullah Shafique", initials: "AS", team: "PAK", line: "Right, Opener, 43* (94)" },
               figures: [{ label: "Balls", value: 31 }, { label: "Runs", value: 14 }, { label: "Dots", value: 22 }],
               label: "This match", note: <PlanSource from="team">Rotate</PlanSource> } },
]} />
```

**Review item 20 (2026-11-23): a ball's action.** A ball may carry **`action: { label, icon }`**, and the feed's **`onAction(id)`** is called when it is pressed: the IconButton atom, quiet and regular, at the row's end, with the play icon unless `icon` names another. `label` is its accessible name and tooltip, supplied by the caller (*Replay ball 12.3*). The Commentary tab gives every ball that can be replayed a play button this way.

An option may not hold a control of its own, so a feed with any action is not a listbox but a **grid** of two columns: each ball a row whose first cell is the ball and whose second is its action, siblings, never one inside the other. If the feed also selects (`onSelect`), the ball's cell is the Button row, pressed when selected; if it does not, the cell is the ball's text and the action is the row's only control. Overs, events and face-offs are rows of one cell. A ball without an action has an empty second cell. A feed with no action at all is drawn and behaves exactly as before.

```jsx
<BallFeed onAction={replay} balls={[
  { id: "13.6", over: "13.6", text: "Shaheen to Pope, left alone.", action: { label: "Replay ball 13.6" } },
  { id: "13.5", over: "13.5", outcome: "wicket", label: "W", text: "Through the gate. Bowled.", action: { label: "Replay ball 13.5" } },
  { summary: "End of over 13, 4 runs" },
]} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **listbox** pattern. The list is **one tab stop**: Tab lands on the selected ball (the first when none is selected), and the next Tab leaves the list.

| Key | Does |
| --- | --- |
| Up, Down | Move focus to the previous or next option; focus moves, the choice does not |
| Home, End | Move focus to the first or last option |
| Enter, Space | Choose the option in focus |

The tab stop follows focus, so Shift+Tab from the list and Tab back return to where you were. A list does not wrap at its ends.

Overs' summary rows, events and face-offs are not options and are skipped.

**With actions, the grid.** Still **one tab stop** (the selected ball, else the one last focused, else the first ball's first control), and overs, events and face-offs are still skipped.

| Key | Does |
| --- | --- |
| Up, Down | Move to the previous or next ball, in the same column (the ball, or its action); a ball without an action takes focus on what it has |
| Left, Right | Move between a ball and its action |
| Home, End | Move to the first or last control of the row |
| Ctrl+Home, Ctrl+End | Move to the first or last control of the feed |
| Enter, Space | Press the control in focus: choose the ball, or run its action |

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Motion

A ball that arrives drops in at the top (`--motion-rise`, `--duration-enter`); a four, a six or a wicket also gets the sweep, a wash of its colour across the row that fades to its resting tint over `--duration-linger`. Balls are followed by `id`, so only the new one moves. Times run by `--motion-scale`; while simulating quickly rows simply arrive. Reduced motion: the row in place with its tint and coloured pip.

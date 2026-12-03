# CalendarGrid

The manager's diary as a grid of days (P2-02, the hub, U2, 2026-11-03): Hub › Calendar's month and, at two weeks, the Overview's fortnight; at one week, Squad › Training's week (P3-01, U10). His own matches, his deadlines, his side's training days and his press conferences; other sides' fixtures are Series › Fixtures.

```jsx
<CalendarGrid label="June 2026" days={[
  { day: "1 Jun", today: true, label: "Monday 1 June, today. Deadline: squad for the 1st Test", events: [{ kind: "deadline", label: "Squad due" }] },
  { day: "4", selected: true, label: "Thursday 4 June, 1st Test, day 1", events: [{ kind: "match", label: "1st Test, D1" }] },
  /* … whole weeks from Monday … */
]} />
```

Seven columns from Monday, a row a week, each day `--calendar-cell-height` (64) tall at least. Each day is its number (`caption`) and its events, each a **pill Tag with an Icon and a word**:

| `kind` | Tag tone | Icon | For |
|---|---|---|---|
| `match` | accent | `ball` | The manager's own matches |
| `deadline` | warning | `alert` | The day a decision falls due: a date, never a countdown |
| `minor` | neutral | `ball` | A match of his he does not take himself (the A side's) |
| `training` | neutral | `dumb` | A day his side trains (P3-01, U10): the day's word, and on a nets day its sessions (*Nets · 2*, *Light*) |
| `recovery` | neutral | `bed` | The day after a match: no sessions (*Recovery*) |
| `press` | neutral | `mic` | A press conference's day (P3-04, U9): *Press*. Neutral, because the conference is held that day and its answer is the inbox's decision; the deadline of a decision stays the warning kind |

**Training days are derived, never set** (U10-4): match days have none, the day before a match is *Light* (a loosener, no drill), the day after is *Recovery*, the rest are *Nets*, which hold the week's sessions, at most two a day. The Tag says the day's word; the day's `label` says it in full ("Tuesday 2 June, nets, 1 session"). Training is never warm or accent: it is the week's background, and the match stays the one accent Tag in it.

A kind the game will have and does not yet (travel) is named in the screen's key with a neutral *Planned* Tag, and the grid draws none of it.

A day is `other` (the month either side, at the disabled opacity), `today` (an accent ring inside the cell and "today" in words after the number) or `selected` (the key fill, `--attr-key-fill`: selection is a fill, never a ring).

**Keyboard and reader.** An ARIA grid with one tab stop (the selected day, else today). The screen moves focus with the arrows by day and Page Up and Page Down by month, and Enter opens the day's item. Each day's `label` is its date and its items in words; the Tags are hidden from the reader so nothing is heard twice. In the app: `kit:CalendarGrid`, built with P2-02.

## Keyboard

The WAI-ARIA Authoring Practices' **grid** pattern. The grid is **one tab stop**: Tab lands on the selected day, else on today, else on the first day.

| Key | Does |
| --- | --- |
| Left, Right | Move a day; they stop at the week's first and last day and do not run on into the next week |
| Up, Down | Move a week |
| Home, End | The week's first or last day |
| Ctrl+Home, Ctrl+End | The first or last day shown |
| Enter, Space | Select the day in focus |
| Page Up, Page Down | **The screen's.** They change the month, which the grid does not know. The grid ignores them and a screen passes its own `onKeyDown`, which sees every key first |

The authoring practices' grid also moves Page Up and Page Down by a screenful; here they mean a month, as the diary's own boards say.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Selection's second signal (K3, X-35)

The selected day's number is bold as well as on the key fill.

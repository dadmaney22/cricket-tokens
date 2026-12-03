# Modal

Match day's modal: the result (22, 22b), the moments (a wicket, a milestone, a record, a dropped catch, a session's end, the innings' end, stumps) and the questions play waits on (who bowls next, who goes in next, the new ball). A scrim over the screen and a centred panel: the head, the body, and the actions in a raised foot. A modal is for an outcome the manager must see before going on, or a question the simulation is blocked on; anything that can wait is a Banner or a line in the feed. The result closes on the scrim and Escape; a question does not, because there is no "no answer".

**The head.** The title in the display face: the outcome, or a dismissal as the scorecard writes it, runs (balls): *Duckett b Shaheen 38 (61)*. The line under it (`sub`) states facts, never narrates: *13.5 overs · Next in: Joe Root*. **`score`** puts the score in the head, right of the title behind a rule, in the score band's type: the side's Roundel, the score, the overs, the lead or target (`{ code, value, overs, note }`). Every moment card and question carries it, so after a wicket the score is in one place and the first thing read. `eyebrow` and the large `roundel` before the title are the result's only.

**The body.** The result keeps its rows: an Icon, the label over the value, an aside. **A moment card or a question has no rows** (the user, 2026-11-02: a list of icon, label and value reads as a template, the same whatever it says). Its body is the parts a scorecard or a broadcast uses:

| Fact | Part |
|---|---|
| How the ball went | HawkEye with its `caption`, the ball's commentary |
| The batter's innings | a one-row DataTable: R, B, 4s, 6s, SR |
| The bowler | SpellFigures |
| The stand | one row of ChartPanel's Partnerships, with its key |
| A list to choose from | a DataTable with `groups`, one figure a column, the suggested row selected |
| Everything else | a FigureLine, or the DataTable's `caption` |

**The foot.** On a question the suggested answer is the primary and names its man (*Bowl Naseem Shah*, *Send in Mohammad Rizwan*); picking another row renames it. On an outcome, Continue (Close on the result). A draw, a tie and no result have no roundel; no result has no player of the match. Leave a part out rather than show it empty.

**Widths.** The panel's width is a token, set by the screen that opens it, one per kind of card: `--modal-moment-width` (620px) for a moment or the result, `--modal-summary-width` (760px) for a session's end and an innings' end (two tables side by side and the fall of wickets' ten columns), `--modal-day-width` (980px) for stumps (the day's sessions, a column of moments each) and `--modal-question-width` (1240px) for a question. A screen names one of the four and never writes a multiple of another.

**Phase G2 (2026-10-29):** the head gained `eyebrow` and `roundel`, and a row its `icon` and `aside`. **P2-08 (2026-11-02):** `score`; the moments and the questions; no rows on either. **X-35 R3 (2026-11-22):** the summary and day widths became tokens.

## Keyboard

The WAI-ARIA Authoring Practices' **modal dialog** pattern.

- **Opening.** Focus moves in, always (a modal is an outcome or a question the manager must meet): to the control marked `data-autofocus` (the suggested answer, in a question), else the first control, else the dialog itself.
- **Tab and Shift+Tab stay inside**, going round from the last control to the first and back; they never reach the screen behind.
- **Escape** calls `onClose`. A question the simulation is blocked on passes no `onClose`, and Escape then does nothing and is not swallowed.
- **Closing.** Focus returns to the control that had it when the modal opened.
- **Name.** The dialog is named by its heading (`aria-labelledby`), so a title that is not a plain string is named as well.

Proved by `src/Cricket.Web/tests/kit/dialogs.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

**Review items 18, 19, 25, 26, 28 (2026-11-23): the event band and the compact head (frame B).** Every moment card opens with `band`, one row on the moment's subtle wash above the head: the kind of moment as a word in the display face, uppercase, in the tone's ink (*Wicket* negative, *Dropped* warning, *Hundred* accent, *Lunch*, *Tea*, *Stumps*, *Innings closed* info); then, pushed to the far right, the match state (`state`: *2nd session*, *Day 2*; *2nd innings*, *Powerplay*) and the clock Icon with the time of day (`time`), the items divided by 1px `--border-strong` rules, never a dot. Nothing else: a band fact that repeats the head or the score block is dropped. Its padding is `--space-3` by `--space-6`. The word carries the meaning; colour is the second signal; the clock is decorative, the time following it. `compact` sets the title at `--font-card-title`, smaller than the result's headline. Every moment card is `--modal-summary-width` (stumps `--modal-day-width`), its body the kit's parts (HawkEye beside an InningsSummary; a WagonWheel beside one; FeaturedPerformer and PerformerList under a side's Roundel), its foot a highlights Button with the `play` icon first where the card has one.

```jsx
<Modal compact band={{ kind: "Wicket", tone: "negative", state: ["2nd innings", "Powerplay"], time: "19:04" }}
  title="Ashcroft c Jeavons b Kirkbride 0 (1)" sub="Next in: I Fairweather" score={{ code: "AUS", value: "7/1", overs: "0.3 ov", note: "Need 214" }} />
```

## Motion

The scrim fades and the panel fades and lifts `--motion-lift` over `--duration-enter`. It goes at once when its record closes it: holding a dialog that traps focus on screen after it is closed would block the screen behind. Reduced motion: it appears and goes. A moment card (one with `band`) is the second of two beats: the score band sweeps first and the card follows `--duration-moment` later; its facts are already in the band. `beats` is the result's three: the winner line, the margin, then the rows (the player of the match), each fading and lifting in turn over `--duration-moment`; a click or a key on it shows all three at once. Times run by `--motion-scale`; while simulating quickly the card's delay is dropped. `ceremony` is one of the rare career moments (a trophy, a job offer, being sacked): the panel lifts in, the headline lands (the settle curve), and the detail and the actions follow, about `--duration-ceremony` in all; a click or a key shows everything at once.

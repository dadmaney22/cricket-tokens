# OverTimeline

Spans laid along the overs of a day: the bowling order from each end, or the fields by phase for pace and spin. Each span is sized by its overs, named, and selectable; the selected one is a stronger accent fill. Pace is the accent and spin is info, apart in lightness as well as hue. When names would be cut short, split the day into two rows (overs 1–45, then 46–90) rather than shrinking the type.

```jsx
<OverTimeline from={1} to={45} lanes={[{ label: "1st end", segments: [{ label: "Shaheen", overs: 7, kind: "pace" }] }]} />
```

**Match day (P2-07), sixth pass.** A span can carry `sub` (its overs: "15 ov") and a `state`: `gap` (nobody set: dashed, in the warning colour), `out` (the bowler cannot bowl: struck through on the negative fill), `affected` (an edit elsewhere moves it: dashed, with the link icon), `done` (bowled: faded). `now` draws the over in play; `resizable` draws the drag handle (review R3: resizing also has a keyboard Stepper). Fields by phase is the same component with field names in the spans.

**Parity round 2 (2026-10-30).** Three things Tactics · Bowling's boards drew around the timeline are now the timeline's own:

- **`changed`** on a span puts a muted "•" after its name, a spell the manager changed on this visit (board 10's "Noman •"). The name carries it, so it is never colour alone, and the span's title says "changed by you".
- **`slot`** opens a row under a lane (`slotLane`, or the selected span's lane), across the track only, for the selected span's editor: an EditStrip between the two ends, as board 10 draws it. It is one timeline still, so moving between the lanes with the keyboard is not lost to a second one.
- **`OverTimeline.Legend`**, the key: `pace` and `spin` (the lane swatches), `changed` (the "•"), `marker` (the dashed line: "New ball due"), and `field` (the selected span's swatch with the field's name, in the caption size: "New ball · 3 slips"). It is placed where the board places it: on the totals row's right under the bowling order (10, 10e, 10f), in the Panel's aside over the fields by phase (11).

```jsx
<OverTimeline.Legend items={["pace", "spin", "changed", { kind: "marker", label: "New ball due" }]} />
<OverTimeline.Legend items={[{ kind: "field", label: "New ball, 3 slips" }]} />
```

## Keyboard

A **toolbar**-like group of spans, **one tab stop**, on the selected span (the first when none is selected).

| Key | Does |
| --- | --- |
| Left, Right | Along a lane; they stop at its ends and do not run on into the next lane |
| Up, Down | To the span in the lane above or below that lies under the centre of this one (the nearest, where none does) |
| Home, End | The lane's first or last span |
| Enter, Space | Select the span in focus |

**Dragging is never the only way** (WCAG 2.5.7). The handle drawn on a span's edge (`resizable`) is for a pointer and is hidden from the keyboard and the reader. The span's length is changed in the editor the `slot` opens under the selected span, which a keyboard reaches by Tab; the screen builds that editor (a Stepper or two fields), and the timeline moves nothing by itself.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Selection's second signal (K3, X-35)

The selected span has an accent bar along its bottom edge as well as the fill and border.

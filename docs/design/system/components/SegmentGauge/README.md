# SegmentGauge

Five cells, 9 by 12px with a 2px gap, filled in the colour of the state, with a word after them.

```jsx
<SegmentGauge label="Stamina" value={2} tone="warn" word="Tiring" />
<SegmentGauge label="Rhythm" value={4} tone="ok" word="Grooved" />
```

Colour is the state, and the word is the second signal. Never ship one without the word.

**The board's confidence (P2-04, 2026-11-03)** is five cells for its five words (Losing patience, Under pressure, Uneasy, Settled, Secure: one cell each, so the shape and the word agree), the tone `neg`, `warn`, `info`, `ok`, `ok`, with the figure out of 100 printed beside the gauge, never inside it.

**Match day (P2-07):** `micro` is the live cards' form: the label in the micro style above-left, the word in text colour, the cells still carrying the tone.

**Match day (P2-07), sixth pass.** `small` is a table cell's form: 6x10 cells and the word as a caption, the label kept only as the accessible name (the team sheet's Condition column). The word turns red only when the tone is `neg`.

**Phase G2 (2026-10-29).** `mute` is the grey of a value that is not the player's own: the cells and the word in the muted ink. Tactics' Overview (board 8) draws each batter's approach against pace and spin as four cells and a word, his own in the accent and the team's in grey ("Grey follows the team").

## Motion

A cell that fills or empties changes colour over `--duration-move`.

## The motion ideation's kit batch

**Dots** (`shape="dots"`, the user's decision of 2026-11-23, "Gauge = Dots"): round cells with a wider gap, the same fill and tone inks. Cells stay the default.

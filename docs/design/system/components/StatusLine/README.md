# StatusLine

A state as a mark and a word in its colour, with no box: "Legal field", "1 to fix", "Doubtful". The glyph carries the state as well as the colour, so it never rests on colour alone. Lighter than a Tag; use it where a sentence of status sits beside other content.

Five tones: `ok` (the accent, a tick), `warn` (a triangle), `neg` (a cross), `muted` (three dots) and `info`, a wait the game is holding for that is neither good nor bad ("Rain. Waiting for play to resume.", 19c), in the info blue with a clock unless it names its own icon (`icon="rain"`).

```jsx
<StatusLine tone="warn">1 to fix</StatusLine>
```

On a filled surface (an edit strip, a footer bar, a raised Surface) the muted tone is drawn in the secondary ink: the muted ink is 4.23:1 on the raised step, under the 4.5:1 text needs.

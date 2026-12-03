# RankMove

How a position moved: a side's or a man's place in a ranking since it was last read, or a place at the start and the end of a season. Rankings' *Move* column on every table (teams, batters, bowlers, all-rounders), the Season review's rank line per format, and a table position read after a match.

```jsx
<RankMove by={2} />          // up 2
<RankMove by={-1} />         // down 1
<RankMove by={0} />          // no change: an en dash
<RankMove fresh />           // New: back on the table, or on it for the first time
<RankMove from="4th" to="3rd" />
```

Two forms, closed. **`by`** is the places: the `up` or `down` chevron and the figure, unsigned, in the small role and the secondary ink; no change is an en dash; `fresh` is the word *New*. **`from` and `to`** are two places in words with the `right` chevron between them, the end place in the primary ink. It is an image to a screen reader, named *up 2*, *down 1*, *no change*, *new* or *from 4th to 3rd*, and its title says the same.

**No colour of its own** (U11, 2026-11-03). Up is not mint and down is not red: a ranking moves after every match, a table of twelve would be a column of traffic lights, and a fall is a fact to read, not an alarm. The chevron's direction and the figure carry it, so it survives any colour vision and the grey of a print. Built from Icon (the small size for a direction, the caret between two places) and Text. A rating's change in points (*+31*) is not a place and is a signed figure in its own column, not this part.

## Motion

A move that changes is drawn new at once and set in the accent, fading back over `--duration-linger`.

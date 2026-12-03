# FormStrip

What he actually scored, against his own standard.

```jsx
<FormStrip innings={[12,68,4,0,91,34,149,22]} standard={39.6} />
<FormStrip innings={[19,134,47,2,88,61]} standard={48.1} form="squares" />
```

RECORD, so it prints its figures. Bar height is the score against HIS OWN average, not a fixed scale. A duck is a stub, not an absence — a zero drawn as nothing reads as 'did not bat', which is a different and much less interesting fact.

**`squares` is the player table's Last 6** (P2-09, 2026-11-03), the kit's `k-sq`: one `--form-square-size` (11) box an innings, `.cm-formsq`. **The form ramp is its own**, as DESIGN.md §2 and `tokens.json` say: `grade-high` (mint), `grade-mid` (lime), `form-low` (the lighter olive) and `form-poor` (red). Both forms had drawn the grade pill's ramp, whose bottom step is the overlay neutral, 1.20:1 against the panel (1.07 light), so a poor innings all but vanished (U4's N5). **Nothing in colour alone:** lightness parts the top two steps from the olive; the bottom step is a **ring**, not a fill, because the olive and the red sit at one lightness; in bars the height carries it. A duck is the bottom step in squares and a stub in bars. Every box and bar carries its runs on hover, and the name says each innings in words against his average ("Last 6 innings, against his average of 48.1: 19, below; 134, well above; …"). Where the figures matter, print them (the bars' `figures`, or the Batting view's columns).

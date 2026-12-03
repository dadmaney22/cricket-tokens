# GradeMark

A number whose grade is part of its meaning (a batting average, an economy rate), as a solid pill or a coloured figure.

```jsx
<GradeMark grade="high">54.17</GradeMark>
<GradeMark grade={3} variant="figure">31.20</GradeMark>
<GradeMark value="–" />
```

Two forms, closed. `pill`: the number on a solid fill, g1 mint, g2 lime, g3 olive, g4 the raised neutral (`--grade-*`, `--grade-*-text`); the grade is read twice, by colour and by the value. At most THREE pill columns in a table; a fourth turns it into confetti. `figure`: no fill, the grade is the number's colour, for a dense table (P2-07). With no grade it is the plain figure, **in the row's own weight** (regular; P2-09, 2026-11-03): it had been 600 in the primary ink, which is the g3 figure exactly, so an ungraded average read as a low one (U4's N6). Regular against g3's 600 is the difference; an ungraded figure in a graded column says why in its title and its name ("53.00, not ranked, fewer than five innings").

**Merged here (decision 2, 2026-10-29):** GradePill and GradedFigure. Their props are still read (`band`, `figure`) until phase C moves their callers. In the app: `Border.Graded` and `TextBlock.GradedFigure`.

## Motion

A mark whose figure changes is drawn new at once and flashes: a pill rings in the accent, a figure is set in the accent, each fading back over `--duration-linger`. A body that is a part never flashes. Reduced motion: the new figure, no flash.

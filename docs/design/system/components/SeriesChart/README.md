# SeriesChart

The drawing inside a chart panel: lines (the worm, run rate), bars (Manhattan), horizontal bars (partnerships, dismissals) and spans (bowling spells), from the picture the game's chart builders make. It is given values and positions and computes no cricket; every label, figure and end label arrives finished.

```jsx
<SeriesChart shape="Lines" xMax={90} xUnit="ov" label="The worm: Pakistan 287, England 301"
  series={[{ label: "Pakistan", values: runs, end: "PAK 287" }, { label: "England", values: runs2, end: "ENG 301" }]} />
```

**It draws at its own width.** The part measures its column and lays the drawing out in those pixels, so the axis figures stay 9px and an end label 10px (the panel's `tk` and `lb` marks, set by tokens) whatever the width. A drawing scaled by a viewBox shrinks its type with the column.

**Two series are told apart by more than colour.** The second line is dashed (5 3) and its swatch in the key is dashed; the second set of bars is outlined where the first is filled. Two series with the same values still read as two, the dashes showing the first line through. Ticks on both axes are whole values only. A lone line takes `area`; two lines never do. A series' `end` is placed after its last point and pushed apart from another's.

**The key** is an HTML row under the drawing: a swatch in each ink (a line, a dashed line, a square, an outlined square, a dot for a wicket), then its words. The picture's own `legend` wins; with none, two series make one entry each from their labels; `legend={false}` draws none. In horizontal bars the legend's inks also colour the parts of a bar in order (a partnership's two batters, then the extras).

**Text alternative.** `label` is the drawing's `aria-label` (the chart's summary sentence). The figures table under a chart (DataTable, in the ChartPanel's `figures`) stays the accessible way to read the numbers; the drawing is never the only one. It has no keyboard behaviour: nothing in it is pressable.

**Review item 31 (2026-11-23): wickets stacked, and the second side's as rings.** On bars a point's numeric `label` is the bar's wickets, one dot each stacked upward from the bar's top. A point with `alt` is a ring (negative stroke, panel fill), as is a legend `dot` entry with `alt`: the worm with both sides drawn tells each side's wickets apart by shape. Inside a ChartPanel a line now keeps its own ink (the panel forced the accent), so the worm's second side is the info blue and dashed.

## Motion

The first time the chart has marks its bars rise from the baseline in turn (`--duration-enter`, `--duration-stagger` apart) and its lines draw left to right; once drawn, only a new over's bar grows. Times run by `--motion-scale`. Reduced motion: drawn complete.

# PartnershipRow

One stand as a row of the Partnerships chart, outside the chart: a moment card (a wicket, a milestone) shows the partnership it broke or built this way. It is the chart's own marks and never a meter of its own, so the stand on a card and on the Stats tab cannot drift apart.

```jsx
<PartnershipRow ordinal="3rd" parts={[38, 23, 3]} value="64 (112)"
  legend={[{ label: "Duckett 38 (61)", ink: "Accent" }, { label: "Crawley 23 (51)", ink: "Lime" }, { label: "Extras 3", ink: "PipRun" }]}
  label="3rd wicket partnership: 64 (112); Duckett 38 (61), Crawley 23 (51), extras 3" />
```

**The row.** The wicket's ordinal in the muted figure, then the bar, then the stand's runs (balls) in the primary figure after it, then the chart's key line under it naming the two batters with their runs (balls) and the extras. The bar is 20 high with 2 corners; its segments lie end to end, the first-named batter's in the accent, the second's in lime, the extras in the run pip's grey, each as long as its runs. The whole stand fills the bar's room, because one row has nothing to be scaled against. A segment with no runs draws nothing.

**It counts nothing.** The ordinal, the figure after the bar, the segments and the key arrive finished from the game's `PartnershipRow` record, whose `Parts` and `Key` are exactly `parts` and `legend`.

**Text alternative.** The row is a group named by `label`, the record's `Spoken` sentence; the bar and swatches are decorative and hidden from assistive technology, since the words carry every figure. Nothing in it is pressable, so it has no keyboard behaviour.

**Review item 31 (2026-11-23): the stand form.** `variant="stand"` is one row of the Stats tab's Partnerships (option A, stand by stand): the wicket's ordinal in the display face; the batter in first on the left (`first`: name and runs (balls)), right-aligned to the bar; the partner on the right (`second`); between them the bar on a rounded track, split by who scored what (the first batter in the accent, the extras in the run pip's grey, the partner in lime), centred and as long as the stand against the innings' best (`scale`); the stand's runs (`total`) in the display face with its balls (`balls`) at the right. The chart's key (*1st batter*, *2nd batter*, *Extras*) is drawn once under all the rows by the screen.

```jsx
<PartnershipRow variant="stand" ordinal="5th" first={{ name: "Saud Shakeel", figure: "79* (151)" }} second={{ name: "Mohammad Rizwan", figure: "53* (88)" }} parts={[79, 53, 2]} scale={1} total="134*" balls="(239)" />
```

# WorkloadGauge

Rolling 30-day overs against the safe band.

```jsx
<WorkloadGauge overs={112} safe={90} />
<WorkloadGauge overs={84} nets={12} safe={90} windowLabel={false} />
```

The safe line is InjuryModel.HeavyWorkloadOvers itself, not a display constant: a gauge whose line disagreed with the model that actually breaks bowlers down would teach the wrong lesson, confidently.

**Past the line** the fill turns warning **and** the caption says *past the line* in the primary ink before *safe to 90*, and the reader hears it: the colour is never the only sign.

**Nets** (P3-01, training, U10, 2026-11-03). `nets` is the part of `overs` bowled in nets, which a Hard training week adds to the same thirty days (the injury model reads both). The fill splits in two: the match overs solid, the nets overs after them **hatched** in the same colour and edged in it, so the two differ by texture and by place, never by a second colour; and the caption prints the split, *84 overs · 72 match, 12 nets · safe to 90*, heard as "84 overs in the last thirty days, 72 in matches, 12 in nets, safe to 90". A screen that splits them passes `nets={0}` for a bowler with none, so every row of a table reads the same way. Without `nets` the gauge is one fill, as before.

`windowLabel={false}` drops *Rolling 30 days* where a column head already names the window (a table's *Thirty days*); the caption then wraps under the bar if the cell is narrow. In the app: `kit:WorkloadGauge` (Squad › Fitness's Workload, Training › Load).

## Motion

The bowled fill grows from nothing when first drawn and moves to a new value, as Meter's does.

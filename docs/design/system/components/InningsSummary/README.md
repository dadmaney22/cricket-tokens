# InningsSummary

An innings, a session or a day at a glance, as the moment cards draw it (review items 18, 19, 26, the user's frame B, 2026-11-23): a heading, then one bordered box (`--border-strong`, `--radius-medium`). One part with two forms, as the decisions asked: *the strip is the innings block's box in a session form; build it as one part with variants rather than two*.

```jsx
<InningsSummary name="Shafique" fours={6} sixes={0} strikeRate="46.08" dots={0.61} control={0.79} />
<InningsSummary variant="session" heading="The morning session" overs="29" runs="98" wickets="2" runRate="3.38" fours="11" sixes="1" dots={0.68} />
<InningsSummary variant="session" heading="The day" overs="83.2" runs="289" wickets="4" runRate="3.47"
  sessions={[{ name: "Morning", overs: "29", score: "98 for 2", runRate: "3.38" }]} />
```

**The innings form** (a wicket, a milestone). The heading is *Shafique's innings* in the heading role, weight 600: a heading, not an eyebrow (the user and the impeccable pass both refused a small uppercase label). Row 1 is three cells, **Fours | Sixes | Strike rate**, each the label first (caption, secondary) then the figure in the display face at `--font-figure`, the cells divided by 1px `--border`. Row 2, on `--surface-raised`, is two Meters, *Dot balls* and *In control*, in the accent band with the percentage as the figure. Runs and balls are **not** repeated: the card's title says them. Without dots and control the Meter row is left out.

**The session form** (`variant="session"`: lunch, tea, the day at stumps). The `heading` given; row 1 four cells, **Overs | Runs | Wickets | Run rate**; then either a raised row of small label-value cells (*Fours 11*, *Sixes 1*) with a *Dot balls* Meter across the last two columns, or one raised line per session (`sessions`: Morning, Afternoon, Evening, each its overs, score and run rate).

Tried and refused by the user: a key-value list on a raised panel; figures floating without a frame; the figures at `--font-score`; SegmentGauge cells instead of the Meters. A missing figure is left out, never drawn empty; every figure is text, so nothing rests on a Meter's fill.

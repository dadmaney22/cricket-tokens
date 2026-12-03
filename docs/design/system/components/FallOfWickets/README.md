# FallOfWickets

The fall of wickets as the Stats tab draws it (review item 31, the user's design, board StatsLive, 2026-11-23): a labelled runs line (*RUNS* at its left, ticks every fifty under it, the score at its end) with each wicket a dot where it fell; then, under it, one row per wicket: the score at the fall in the display face (*1-51*), the batter, how out, the over (*14.3 ov*). No table header. The key under it says *Score* and *Wicket*.

```jsx
<FallOfWickets total={289} totalLabel="289/4" falls={[{ score: "1-51", runs: 51, batter: "Saim Ayub", howOut: "c Root b Atkinson", over: "14.3" }]} />
```

The part counts nothing: each fall's place on the line (`runs`) and every word arrive counted. The line is a picture named by the falls in order (`role="img"`); the rows, an ordered list, are the way to read it.

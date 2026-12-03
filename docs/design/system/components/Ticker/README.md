# Ticker

The results ticker, while the season advances or a season is simulated: the seam turning (SeamMark) beside what the game is doing, a bar that fills with the work's real progress, and the results from the rest of the world arriving as rows, newest first.

```jsx
<Ticker label="Advancing" done={7} total={18} items={[{ id: "412", text: "AUS v IND: AUS won by 4 wickets" }]} />
```

`done` and `total` are the presenter's own count, never a guess: the bar never runs ahead of the work. The bar is a progressbar for a reader; the rows are not announced one by one.

## Motion

Each result arrives fading and lifting (`--duration-enter`); the bar's fill moves to the new value over `--duration-enter`. The motion only reports progress and never adds time: the ticker is drawn while the work runs and goes when it ends. Reduced motion: the rows in place and the bar stepping.

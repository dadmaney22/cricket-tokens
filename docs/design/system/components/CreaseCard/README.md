# CreaseCard

One of the three cards on Sit back's score band: the striker, the non-striker or the bowler.

```jsx
<CreaseCard
  name="Joe Root" initials="JR" team="ENG" mark="striker" yours
  figure="93* (162)" sub="Right-hand batsman, strike rate 57"
  gauges={[{ label: "Settled", value: 4, tone: "ok", word: "Set" }, { label: "Tiredness", value: 2, tone: "info", word: "Fresh" }]}
  stats={[{ label: "4s", value: "11" }, { label: "6s", value: "0" }, { label: "Dots", value: "61%" }, { label: "Control", value: "88%" }]}
  says="Joe Root, your batter, on strike, 93 not out from 162 balls"
  onOpen={() => openPlayer(id)} />
```

**The marks differ by shape**: `mark="striker"` is the filled `Dot`, `mark="partner"` the hollow ring; a bowler has none. **The name is the button**: pressing it calls `onOpen`. Its accessible name is what it shows, the name and the figure, and `says` is its description: the whole card in words. A long name shortens with an ellipsis and keeps its mark; the full name is the button's title.

`folded` puts the gauges and the figures away. The card is tinted with its side's colour (`team`), the wash the Stage header uses. The avatar is initials: the game has no portraits. Every figure arrives finished; text is primary or secondary ink, never muted, because the card is glass over the scene.

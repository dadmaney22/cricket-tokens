# ScoreBar

The live score, persistent on every screen while a match is live.

```jsx
<ScoreBar
  battingSide="England" score="247-4" overs="(61.2 ov)"
  standing="Need 89 more to win" fixture="4th Test &middot; Lord's &middot; day 4"
  partnership="63 (94)" runRate="4.02" lastTen="38-1" />

<ScoreBar collapsed battingSide="England" score="247-4" overs="(61.2)" standing="Need 89 more" />
```

Set 'collapsed' below --layout-tall-height: the full bar plus rail, header, tabs and breadcrumb leaves under 560px of content at the 1280x720 floor, and the score is the one thing that can survive in less space.

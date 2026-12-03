# FeaturedPerformer

The best of an innings, featured: one raised row (`--surface-raised`, `--radius-medium`) with the player's avatar, his name in 600, one supporting fact at the caption size in the secondary ink, and his figure at the right in the display face. The next best follow it as a PerformerList. Review item 28 (the end of an innings, option 2, *best of each, featured*) and item 29 (the innings break's Top batters and Top bowlers): one part, two places.

```jsx
<FeaturedPerformer name="K Wilding" fact="Strike rate 202.63" figure="77" sub="(38)" />
<FeaturedPerformer size="row" name="D Kingsley" fact="Econ 10.00" figure="2-20" />
```

`size="card"` (the default) is a moment card's: the card avatar, the figure at `--font-figure`. `size="row"` is a Panel's on the break page: the row avatar, the figure at `--font-title`. `sub` follows the figure in the secondary ink at the heading size, as *(38)* follows *77*.

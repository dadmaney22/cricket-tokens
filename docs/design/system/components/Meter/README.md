# Meter

A proportion small enough for a table cell.

```jsx
<Meter value={0.82} band="positive" label="STAMINA" />
<Meter value={0.34} band="warning" label="PITCH WEAR" figure="34%" />
```

Bands are semantic and reserved for meaning — a pitch holding together is not 'positive', it is neutral.

**Item 3 of the 2026-11-23 review: two variants.** The rounded pill track and the capitals label are gone. `ruled` (the default) is one row: the label in the secondary ink, a flat 6px bar on `--surface-raised` with square ends filled to the value in the band's ink, the figure at the right in 600; the meter everywhere unless a screen asks otherwise (the moment cards' *Dot balls* and *In control*, fitness lists, pitch wear). `figure` leads with the figure in the display face at `--font-title`, the label under it at the caption size (secondary, sentence case), and under that a 2px hairline on `--border` filled to the value: for a meter whose number is the point, alone or in a short row of big figures.

```jsx
<Meter label="Dot balls" value={0.46} figure="46%" />
<Meter variant="figure" label="Pitch wear" value={0.34} figure="34%" band="warning" />
```

## Motion

The fill grows from nothing when first drawn (`--duration-enter`) and moves to a new value (`--duration-move`). Reduced motion: drawn full, and it jumps.

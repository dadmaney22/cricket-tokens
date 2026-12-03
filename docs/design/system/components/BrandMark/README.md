# BrandMark

The brand's mark: the ball and its seam, in the accent and the accent's ink, turned 24 degrees.

```jsx
<BrandMark size={28} />
<BrandMark size={64} label="Total Cricket" />
```

An atom, so a part that shows the brand composes it rather than drawing its own SVG (HeaderBand's brand form does, at 28px). **64px and up it is stitched** (the ridge at 3.2 and a row of stitches at 1.5); **below, the ridge alone** (7 units, 9 at 16px), because stitches that small are noise. Colour comes from the tokens (`--accent`, `--text-on-accent`), so the theme swaps it for free; the consumer gives the size only. It is a ball on the ground: never in a tile, never recoloured. With `label` it is an image with that name; without, it is decoration beside the name it stands with. The Wordmark (the stitched name) is its own drawing; see the Wordmark card.

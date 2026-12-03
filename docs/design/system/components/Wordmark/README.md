The Total Cricket wordmark and mark: the name cut in two and stitched like a ball, and the ball itself.

**Wordmark.** "Total Cricket" in `--font-display` (Barlow Condensed 700), cut horizontally through the
x-height, each half moved 3.5% of the type size away from the cut, and the gap stitched in `--accent`:
a ridge line plus a row of slanted stitches on each side. Set as one line; never stacked, never
tracked, never in another face. Below 32 px tall, drop the stitches and keep the ridge.

**Mark.** A disc in `--accent`, the seam's ridge and stitches in `--text-on-accent`, the seam curve
turned 24°, clipped to the disc. 64 px and up: ridge 3.2 and stitches 1.5 in a 64 unit box. 32 px and
below: the ridge alone, 7 units (9 at 16 px). The theme swaps it for free: teal and white in light.

**Lockup.** Mark, then the wordmark at the mark's height, gap one quarter of the mark. In the header
band the mark is 28 px and the name is plain `--font-display` text, because a stitched word under 32 px
is noise.

**Seam rule.** The ridge and stitches as a line, at 50% opacity, for the splash and the store only. Not
in the interface: under the header band it was too much. It is not a divider.

**What the consumer provides:** the size and the theme. Colour comes from the tokens; never set it.
**Assets:** the Brand group (`total-cricket-mark*.svg`).

## The part

```jsx
<Wordmark height={64} />
<Wordmark height={28} label={null} />
```

**Wordmark** is an atom, drawn in a 1000 by 190 box exactly as above: the name at 200 stretched to the box, the cut at 160, each half 7 off it, the ridge 1.4 wide and 118 stitches at 1.8. The consumer gives the `height` and the width follows. At 32 and above it is stitched; below, the ridge alone, at least a pixel wide. `label` is its image name, "Total Cricket"; `null` makes it decoration. The app's WordmarkControl draws the same proportions (the cut 0.27 of the size above the baseline, each half 0.035 off it). The lockup is a row of BrandMark and Wordmark at the mark's height with a gap of a quarter of it, composed by the caller; the header band keeps its own plain-text name.

## Motion

`intro` plays the launch once, on the front door: the name's halves start together and part to their places as the mark settles (`--duration-ceremony`, the settle curve). Any key or click shows it settled. Whether it plays is the screen's: once per launch. Reduced motion: drawn still.

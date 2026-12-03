# WagonWheel

The ground as an ellipse with the pitch in the middle and a line to where each scoring shot went. Boundaries are mint and heavy with a dot at the rope, and a six is a ringed dot; singles and twos are thin grey lines.

```jsx
<WagonWheel shots={shots} field={[[.57,.68,"slip"]]} />
```

Mint here means a boundary, not "good": say so in a caption. Fielders are labelled in white with a dark halo so the label reads on the grass.

`width` and `height` are numbers, not CSS lengths: they are the drawing's own coordinate space and its largest width, and the svg is 100% of its container up to that. Size the wheel by the container it sits in; pass the numbers only to change its proportions.

**X-35 (2026-11-22): names that do not print over each other.** A name sits above its dot; a fourth member of the tuple, `true`, puts it below, as Ground's `below` does. `spread` places each name where it clears the names and dots already drawn: above, else below, else right, else left. It is off by default, so a board's wheel is drawn as it was; the live screen's Field view turns it on, where two close catchers or mid-off and the bowler otherwise share one spot. The part estimates a name's width from its letters, which tells two names apart and no more.

```jsx
<WagonWheel shots={shots} spread field={[[.52,.3,"Denholm"],[.5,.32,"Fenwick"]]} />
```

**Review item 19 (2026-11-23): the batter at the top.** The user: the batter at the top (north), the bowler at the bottom (south), as Ground draws the field. The wheel was drawn the other way up, a straight drive going up the page; its shots are now turned a half-turn about the middle (not mirrored, which would swap off and leg): the striker's stumps above the middle, angle 0 pointing down. `field`, already in Ground's frame (keeper's end north), is not moved. Applies everywhere the part is used.

## Motion

A new shot's line draws out from the pitch to where the ball went (`--duration-enter` by `--motion-scale`). Reduced motion: the line in place.

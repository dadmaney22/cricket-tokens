# PitchMap

Where a bowler's deliveries pitched, on the strip in perspective, banded by length (yorker, full, good, short). Each delivery is a numbered disc coloured by its ball in the over, using the Okabe-Ito key. A wicket gets a red ring.

```jsx
<PitchMap marks={marks} colourByBall keyed />
```

The band name is written on the pitch and the count sits at the right of each band, so nothing is a colour read. The band shades follow the concept and are NOT ordered by lightness. Under 140px wide the labels drop.

## The spell, the spread and the game's own lengths

```jsx
<PitchMap marks={over} previous={spell} spread bands={[1.5, 4.3, 7.1]} />
```

Three additions, each off until asked for, so a map without them draws exactly as it did.

- **`previous`** ghosts the spell's earlier balls under the over's discs: small (3.6 across the drawing's 200), faint, no number, drawn before the discs so the over reads over them. It is the app's pitch view with the spell shown.
- **`spread`** pushes overlapping discs apart until none cover another, each by half of what is missing, at most a few pixels, so six balls on the same spot are still six readable numbers. It is the design's spread (forty passes) and deterministic: the same marks always give the same picture. Off, a disc is drawn exactly where the ball pitched.
- **`bands`** takes the three cut points, in metres from the batter's stumps, where yorker meets full, full meets good and good meets short. The game sends its own (the engine's are 1.5, 4.3 and 7.1), so a ball the engine called good is drawn in the good band and counted there, rather than by the concept's sample 1.5, 4.5 and 7, which stay the default. The counts at the right of each band follow the cuts.

## Motion

A new delivery's disc drops onto its spot (`--duration-land`) and throws up a puff of dust in its ball colour that spreads and fades (`--duration-puff`; board Subtle, tile 2). The spell's earlier pitchings (`previous`) stay as faint scuffs, so a length visibly wears. Times run by `--motion-scale`; while simulating quickly there is no puff. Reduced motion: the disc and the scuffs, no puff.

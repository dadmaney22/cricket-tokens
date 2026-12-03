# ContinueButton

The action that moves the season on. Barlow Condensed 700 at 18px on mint, 46px tall.

```jsx
<ContinueButton label="Continue" sub="Play is on" />
<ContinueButton label="Over break" sub="Who bowls the 73rd?" alert count={3} />
```

`alert` turns it warm orange with a count in a filled circle. `sub` says what is waiting, so the colour is never the only signal.

## Motion

`working` is the season advancing ({ done, total }, the work's own count): the seam turns in the arrow's place and a bar along the foot fills with the real progress (`--duration-enter`); the button says it is busy. When the count of decisions rises it bumps once, a small rise and settle (`--duration-moment`, the settle curve), never a loop. Reduced motion: the seam still, the bar stepping, the count with no bump.

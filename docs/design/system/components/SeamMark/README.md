# SeamMark

The loading mark: a cricket ball turning on its seam, in place of any generic spinner wherever the game is loading or simulating (the user's second motion brainstorm, 2026-11-23, board Subtle, tile 1).

```jsx
<SeamMark label="Advancing" />
```

It is drawn only while the presenter says the game is working, and it says nothing about how far the work has got: that is a Meter's or the Ticker's bar.

## Motion

The seam turns about the ball's axis over `--duration-spin` while the ball wobbles slowly off it over `--duration-wobble`. Reduced motion: the ball drawn still, seam up.

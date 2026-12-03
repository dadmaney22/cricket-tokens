# ScreenFrame

The frame every screen sits in, top to bottom: the header band, an optional band (the score band on match day), an optional tab row, the body, and an optional footer bar. **Only the body scrolls**, so the header, the band and the footer's actions never leave the screen. Every P2-07 screen is this frame; the boards are drawn at the 1280 x 720 floor.

```jsx
<ScreenFrame header={<HeaderBand ... />} band={<ScoreBand ... />} tabs={<TabBar ... />} footer={<PlayFooter ... />}>
  <MainRail main={...} rail={...} />
</ScreenFrame>
```

## Motion

`page` names the screen in the body and `travel` says how a new one arrives: `forward` slides it in from the right and `back` from the left (`--motion-slide` over `--duration-screen`, the side of the nav item it was reached from), `rise` fades and lifts it (`--motion-rise`; into or out of a match). Clicks land during it. `pace="fast"` halves every match-day time inside the frame (`--motion-scale`). Reduced motion: the new screen is drawn in place.

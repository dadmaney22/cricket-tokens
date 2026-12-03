# Coin

The toss coin, fallen: the face it landed on, who called and who won. Centre stage on the toss, between the two elevens. The winner's coin is the accent. It animates once; with reduced motion it is simply shown fallen.

**The face is the coin's own type**, Barlow Condensed 700 at the name size inside the 112px disc: part of the drawing, as a roundel's code is the roundel's.

```jsx
<Coin face="Heads" won caller="Shan Masood" winner="Pakistan" />
```

**Review item 16 (2026-11-23): the toss, flip and land.** Given `toss`, the coin rises 120px tumbling end over end (five turns), tops out at 45% of the toss, falls with an ease-in, lands at 88% and settles with one 8px bounce on `--ease-settle`, over `--duration-toss` (1400ms); a soft shadow under it narrows and fades as it rises. It ends on the face the engine drew: decoration over a result already decided. `children` (the result, who called, the choice) fade in 4px upward over `--duration-slow` as it lands, in a polite live region; `onLanded` tells the screen, which moves focus to *Bat first*. With `toss` off or the system's `prefers-reduced-motion` (which wins), it is shown landed with what follows in place: nothing moves. The toss plays once, as the part mounts.

```jsx
<Coin toss face="Heads" won caller="Shan Masood" winner="Pakistan" onLanded={() => batFirst.current?.focus()}>
  <Text role="headline">Pakistan won the toss</Text>
</Coin>
```

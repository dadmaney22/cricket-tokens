# ApproachSlider

A batter's approach, Block to Go hard, as a four-step slider small enough for a table cell. Used for each batter's approach against pace and against spin, and for the team's instructions per phase. A batter with no setting of his own shows the team's value greyed, labelled "Team · Rotate"; moving it gives him his own. The arrow keys move it. It sits beside the older ApproachStepper, which stays for the live card.

**The track (phase G2, 2026-10-29)** carries the boards' dim cool-to-hot tint under the fill, info to accent to warning to negative at 22%, split into its four steps by hairlines in the panel colour, so where a level sits on the scale reads before the word does. The fill and the thumb are the level's colour over it; following the team, the fill is grey on the same tint.

```jsx
<ApproachSlider value={3} label="Shan Masood against spin" onChange={set} onReset={reset} />
<ApproachSlider value={2} team label="Saud Shakeel against pace" onChange={set} />
```

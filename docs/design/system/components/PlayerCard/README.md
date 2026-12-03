# PlayerCard

A player on the match-day side rail. A 52px photo (or initials) with a 2px ring in his team colour, the name in Barlow Condensed 700 at 20px, tags, one big figure, then whatever the card needs.

```jsx
<PlayerCard name="Sajid Khan" team="PAK" yours tags={[{label:"Your bowler",tone:"accent"},{label:"Off-spin"}]} figure={{value:"3-70",caption:"22.4 overs"}}>
  <SegmentGauge label="Stamina" value={2} tone="warn" word="Tiring" />
</PlayerCard>
```

`yours` borders the card in mint. The head washes from the left in the side's colour. Photos are cut-outs; a roundel is used in place of any crest.

**Match day (P2-07):** `compact` is the live decision column's card (44px photo, 26px figure, a hairline footer, not a filled band); `dim` greys its controls; `sub` is the one-line description under the name.

**The head, for the match summary and PlayerMatchStats (phase G2, 2026-10-29).** `eyebrow` puts a line above the name, the Text atom's label in the rating gold with an Icon before it: the player-of-the-match card is a `compact` card with `eyebrow={{ label: "Player of the match", icon: "medal" }}` and his figures as the `figure` ("4-58", "and 3-41"). `role`, `captain` and `stars` put his role icon, the C badge and his StarRating on the name's line; `figures` replaces the one figure with a group, each the label over a display figure ("Runs 94 · Balls 171 · SR 54.97", or Wickets, Runs and Econ for a bowler), right-aligned.

**The live decision column's cards** (the card above): `compact`, `sub` for the one line, `onStrike` for the dot. Inside, each section is a `div.cm-ocb` with a `cm-mlab` label (Approach, His plan); gauges are `SegmentGauge micro` in a `div.cm-meters`; a bowler's figures are SpellFigures; the field set against a batter is a `div.cm-fieldrow` (a 104px Ground beside KeyValues); a plan is a `div.cm-inst` with its `cm-maim` aim grid; the footer is a `div.cm-ofoot` (Farm the strike, Batting plan; Change bowler, Edit his plan).

## Motion

Given a new man (a bowling change), the card fades him in over `--duration-enter` by `--motion-scale`; his figures are his own from the first frame. The same man with new figures does not fade.

## The motion ideation's kit batch

**Stage header** (`head="stage"`, decided 2026-11-23, in its later form of 2026-11-24): a smaller head (`--pad-stage`) on a team-colour wash fading down (`--opacity-stage-wash-top` to `-foot`), the portrait (`--stage-portrait`) ringed in the team colour with a soft shadow, the name in capitals with the strike dot after it so the name lines up with the line under it, the figure at the score-small size with its bracket a size smaller ("93* (162)"). The name and figure clear 4.5:1 on every team colour (worst AUS, 8.3:1). The board drew the figure at 26px; the type scale's 24 (`--font-score-small`) is used, as the scale has no 26. A Stage card never takes the mint border, even for the managed side.

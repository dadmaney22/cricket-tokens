# PitchReport

The reading of a strip: a Panel whose head says what the reading is, then the headline, each trait with its condition icon and a hedged sentence, an optional forecast by day, and a footnote.

```jsx
<PitchReport title="This strip" basis="Expected" headline="Firm, with little grass"
  traits={[{ icon: "seam", label: "Seam", text: "Should seam a little on the first morning" },
           { icon: "turn", label: "Turn", text: "Turn should grow from day three" },
           { icon: "bounce", label: "Bounce", text: "True bounce" },
           { icon: "cracks", label: "Wear", text: "May crack by day four" }]}
  note="What Pakistan's groundsmen usually give a Test, read before it is prepared." />
```

An organism (Panel, KeyValues, Icon, Text), added for match week (P5-07, U7, 2026-11-03). It is P2-07's team-sheet *Pitch report* card as that board drew it, made one part because three screens read the same reading and must not drift apart: the team sheet (`title` "Pitch report", `basis` "Estimate", the day's `forecast`, the ground in the `note`), Match day › Opposition's Conditions (`title` "This strip", or "The hosts' strip" away; `basis` "Expected" days before and "Morning reading" on the day) and Squad › Selection's pitch card (DP-41).

**Words, never figures.** The `headline` is the two strongest traits. Each trait's sentence carries its confidence in its verb: *will* (the word holds with a chance of 80% or more), *should* (55–80%), *may* (under 55%), so no icon, colour or bar says how sure, and a screen reader hears the confidence. The condition icon only sits beside the trait's name; the sun in a forecast takes the rating gold, as the team sheet drew it. The `basis` is a word in the note ink in the head, not a Tag: it says what the reading is (an estimate, an expectation, the morning's reading), never a state to act on.

The keys share `--pitch-report-key-width` (74), so the traits and the forecast line up in one column, as the team sheet's card did. The keys are in the secondary ink, as that card set them (8.8:1 on the panel, where KeyValues' own muted keys are 4.6).

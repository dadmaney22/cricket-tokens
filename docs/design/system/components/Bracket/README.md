# Bracket

A knockout drawn as its shape (P2-10, Series, U4, 2026-11-03): the rounds left to right, each tie a box with its two sides, its date and its result, and the lines that carry a winner into the next round. Series › Tables draws a global tournament's knockout with it, and so will any competition that ends in one (a franchise league's play-offs, U13b). A list that read "to be decided" three times hid who could meet whom; the bracket shows it.

```jsx
<Bracket label="T20 World Cup 2026, knockout" rounds={[
  { name: "Semi-finals", note: "Wed 4 – Thu 5 Mar", ties: [
    { name: "Semi-final 1", date: "Wed 4 Mar", sides: [{ rule: "Winner of Group A" }, { rule: "Runner-up in Group B" }] },
    { name: "Semi-final 2", date: "Thu 5 Mar", played: true, result: "South Africa won by 5 wickets",
      sides: [{ code: "SA", name: "South Africa", won: true }, { code: "PAK", name: "Pakistan", you: true, lost: true }] },
  ]},
  { name: "Final", ties: [{ name: "Final", date: "Sun 8 Mar", sides: [{ rule: "Winner of Semi-final 1" }, { code: "SA", name: "South Africa" }] }] },
]} />
```

**A side is known or named by its rule.** Known: the Roundel (`small`) and the name. Not yet known: an empty dashed ring where the Roundel will be and the rule that fills the slot, "Winner of Group A", "Runner-up in Group B", "Winner of Semi-final 1", in the muted ink. Never "TBD", never blank, never hidden: the rule is already in the competition's structure, and the slot fills the moment its group or tie is settled.

**A played tie is the Button atom's row** (`variant="row"`, `selected` when it was the one last opened, its date and round name then in the secondary ink because the muted one is 3.9:1 on the key fill), so it opens its match; a tie still to come is a plain box, read in its place. The winner's name is 600 with a tick after it, the loser's in the secondary ink, and the result line says how it was settled in words: "South Africa won by 5 wickets", "Tied; South Africa won the super over", "South Africa won by 5 wickets, on the reserve day". A winner never rests on weight or colour alone. The managed side carries the **You** Tag.

**Its own drawing** is the tie's box (the border and the panel surface), the round's line, the dashed ring and the connectors, both in `--text-muted` (the border colour is 1.6:1 on the panel, and the lines are the bracket's shape); everything inside a tie is Button, Text, Roundel, Tag and Icon. Sizes: `--bracket-tie-width` (232) and `--bracket-connector-width` (32). Each round has half the ties of the one before; the connectors join each pair at its middle, which is where the next round's tie sits. Wider than its column, the bracket scrolls sideways in its own box rather than squeezing a tie: three rounds (quarter-finals to the final) take 760 at the 1280 floor.

**Keyboard and reader.** A list of rounds, each a list of ties: "Semi-finals, 2 ties", then "Semi-final 1, Wed 4 Mar: winner of Group A against runner-up in Group B, to be played". Each tie's name is composed from its parts unless `label` gives it; the rings and the connectors are hidden. A played tie is a button in the tab order (Enter opens its match); a tie to come is not, since there is nothing behind it yet. In the app: `kit:Bracket`, built with P2-10.

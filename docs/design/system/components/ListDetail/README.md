# ListDetail

A list beside the detail of the item picked in it, inside one card: Tactics · Bowling's plans by bowler (240), Tactics · Fields' library (200). The list has a hairline after it and the detail takes the rest. Give `sections` to divide the detail with a stronger rule, so "his plan" and "against each batter" read as two things. `height` fixes the pair and lets each side scroll on its own.

`listWidth` is a pixel number or a CSS length, so a token can be passed: `listWidth="var(--list-pane-width)"` (210, a narrow list of a name and a line; `--decision-column-width` is 384).

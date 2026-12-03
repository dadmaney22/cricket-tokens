# MatchupGrid

Bowlers down, batters across: what each bowler does to each batter (Tactics · Bowling's matchups, 10a and 10d). A pairing the manager set is in text colour and 600; one that follows the bowler's or the team plan is grey; an empty one is an em dash (—), since review item 32 (2026-11-23) left the dot to mean only a dot ball. Each bowler may lead with his role (`role`, a `role-*` Icon, and `roleName`, its words), in the secondary ink, as every bowler list on the boards does; `corner` heads the bowlers' column ("Bowler" on 10a). The heads are a table's, in the label role (capitals, muted), and each bowler's name is in the primary ink at the small size, as the board sets them. The picked cell is a fill, never a ring or an edge. Every cell is a button named for its pairing ("Shaheen to Root: inswinger").

**Selection is a fill** (the user's rule, confirmed for this grid on 2026-10-30). Parity round 3 briefly outlined the picked cell with an accent ring, as boards 10a and 10d then drew it (`md-mcell.on`); the user kept the fill, and the boards were redrawn to match.

## Keyboard

The WAI-ARIA Authoring Practices' **grid** pattern (the table is `role="grid"` because its cells take arrow keys). The grid is **one tab stop**: Tab lands on the picked cell, else on the first.

| Key | Does |
| --- | --- |
| Left, Right | Along a bowler's row; they stop at its ends |
| Up, Down | Along a batter's column |
| Home, End | The row's first or last cell |
| Ctrl+Home, Ctrl+End | The first or last cell |
| Enter, Space | Pick the cell in focus |

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

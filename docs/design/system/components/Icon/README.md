# Icon

The line icon set, copied verbatim from the concept's shared chrome (33 icons) and from the Hub concept's own sprite (11 more: dchk, dots, chat, whistle, medic, mic, scope, plane, bed, news, cal), and the match-day set (14 more: sun, part-cloud, cloud, rain, bad-light, swing, seam, turn, bounce, cracks, thermometer, wind, clock, medal). A condition icon always sits beside its word. 24px grid, 1.7px stroke, round caps and joins, `currentColor`, no fill.

```jsx
<Icon name="bat" />
<Icon name="down" size="caret" />
<Icon name="alert" label="Warning" />
```

Four sizes, closed, each a token: `caret` 12px (`--icon-size-caret`: a dropdown's caret, a nav arrow), `small` 13px (`--icon-size-small`: a status mark, a check's tick, a button's icon), `default` 16px (`--icon-size`), `tile` 20px (`--icon-size-tile`: a tile, an empty state). Never below 11px. A pixel number is still read until phase C moves its callers onto a size name. An icon sits beside a word and never carries a meaning alone; give it `label` only when it stands by itself. `Icon.names` lists all 44.

**Role icons** (`role-opener`, `role-batter`, `role-keeper`, `role-spin-allrounder`, `role-pace-allrounder`, `role-left-arm-spin`, `role-swing-bowler`, `role-fast-bowler`, `role-off-spin`, `role-leg-spin`, `role-seam-bowler`): one glyph per role, drawn for match day's tactics tables and adopted into the system on 2026-10-26. Beside a name in a table or list the icon carries the role, with the role as its accessible name and title. RoleGlyph's composed bat-ball-gloves marks stay for the profile until they are reviewed against these.

**Grip** (phase G2, 2026-10-29): six dots, the handle a row is dragged by (the team sheet's eleven, Tactics · Batting's order; the boards' md.css drew it as a dotted cell). It sits on a button named for what it moves ("Move Babar Azam, No. 4"), which also takes the arrow keys, so the drag is never the only way.

**Contract** (P2-02, the hub, U2, 2026-11-03): a page with its corner turned and a signature along its foot, for the Contracts sender in the inbox (a central contract review, an NOC request) and, later, Squad › Contracts. Drawn because `edit`'s pencil had been standing in for it, and one glyph must not mean both "edit this" and "a contract". `Icon.names` lists all 78.

# PlayerName

A player's name as every table and list writes it, left to right: the batting-order number, his `role-*` icon, the name in 600, his badges, and the on-strike dot. With `sub` it becomes two lines, name over a caption. **Badges**: captain (a light "C" square, so it never blends into a selected row), **vice-captain** ("VC" in a square outlined in the primary ink: the captain's square is filled and the twelfth man's outlined faintly in the secondary ink, so the three differ by fill and edge as well as by their letters; P3-07, 2026-11-03, U8's DP-40), keeper (gloves), **stand-in keeper** (the gloves in a dashed square in the secondary ink, "Stand-in wicketkeeper": a man who is not a keeper, keeping because no fit keeper is left in the pool; P2-09, 2026-11-03, the user's U3-19), the two new-ball bowlers (a ball with 1 or 2), twelfth man ("12", outlined). Each badge has a label; none rests on colour. `out` mutes the number and name for a man out of the XI.

Used on the team sheet, every Tactics list and table, the live scorecard, the player pickers, the player table (Players, Selection, the dressing room), where the captain and the vice-captain of the format in view are marked.

**Its own type:** the name is 600 at the size of the line it sits in (a table's 12.5, a list's 13), so it takes its size from its row, which a role would fix; and the badges' letters are the badges' own (10px 700 in a 16px square, 8.5px outlined, the vice-captain's two letters widening his square by their own width, 9px for the new ball's subscript), marks with a label rather than words.

Every badge is an image named by its label ("Wicketkeeper", "Captain"), so a screen reader reads it and axe does not rate an unnamed span.

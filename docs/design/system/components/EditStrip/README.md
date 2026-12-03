# EditStrip

An editor that opens in place as a strip inside the card it edits, full width, with no side column: Tactics · Bowling's spell editor under the over timeline. The head names what is being edited and what it was; then a row of labelled controls (bowler, spell length, when he tires); then what the change does ("His day · 19 overs"). Actions sit on the head's right.

**Parity round 2 (2026-10-30).** `icon` leads the head: the bowler's role icon, as board 10's spell head draws it ("Spell 1" after the spinner's mark), with `iconLabel` its words. A control's own `was` sits beside its label ("Length was 8"), where board 10 puts it: the change is shown where it was made. The head's `was` stays for a change to the whole thing (a spell given to another bowler). Inside OverTimeline's `slot`, the strip opens between the two ends.

A quiet button or a muted StatusLine inside it is drawn in the secondary ink: the muted ink is 4.23:1 on the strip's raised fill.

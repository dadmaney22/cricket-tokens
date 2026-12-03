# FactList

Facts with an icon each, the label in the micro style above its value: the next innings' new-ball pair, first change, field and player plans. More spaced than KeyValues, for a panel that is read once rather than scanned.

`variant="rail"` sets each fact on one line in two columns: the icon (14px, muted) and the label in the secondary ink in a 128px column, the value in the primary beside it, all at the caption size. The innings break's match situation (19: Next session, Ground time, Overs left today, Forecast), where a short list is read down its values.

```jsx
<FactList items={[{ icon: "ball", label: "New ball", value: "Shaheen and Naseem" }, { icon: "field", label: "Field", value: "New ball, 3 slips" }]} />
```

**Review item 29 (2026-11-23): the new-ball badge.** An item's `badge` (`newBall1`, `newBall2`) takes the icon's place with the team sheet's opening-bowler mark, the ball with a small 1 or 2, as PlayerName draws it, named for a screen reader (*Opens the bowling*, *Second new-ball bowler*). The innings break's plan lists *Bowler 1* and *Bowler 2* so, then *Field* (`field`) and *Player plans* (`users`).

```jsx
<FactList items={[{ badge: "newBall1", label: "Bowler 1", value: "I Kirkbride" }, { badge: "newBall2", label: "Bowler 2", value: "I Abbott" }]} />
```

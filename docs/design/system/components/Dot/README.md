# Dot

A small accent dot that marks one thing in a list: the batter on strike, an unread message.

```jsx
<Dot kind="on-strike" /> Babar Azam
<Dot kind="unread" /> Selectors: name the squad
<Dot kind="unread" read /> PCB medical
```

`on-strike` is `--on-strike-dot-size` (7px), `unread` is `--unread-dot-size` (6px), both the accent. Once `read`, an unread dot keeps its place but draws nothing, so the rows do not shift as messages are read. It never carries the meaning alone: the row says it in words too. In the app: `Ellipse.OnStrikeDot` and `Ellipse.UnreadDot`.

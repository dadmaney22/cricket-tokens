# XIList

A side's eleven in batting order, with the captain (c), the keeper (wk) and the 12th man marked. Both sides stand either side of the coin on the toss.

```jsx
<XIList code="PAK" name="Pakistan" players={[{ name: "Saim Ayub" }, { name: "Shan Masood", tag: "c" }]} />
```

## Motion

A player is followed by `id`, else his name (two men of one name kept apart), so when the order changes each row glides to its new place over `--duration-move`. Reduced motion: drawn in the new order.

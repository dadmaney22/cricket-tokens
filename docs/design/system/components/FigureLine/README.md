# FigureLine

A quiet line of figures, each an icon, a label and a value, with no boxes: run rate, partnership, new ball. It replaced the score band's stat cards on Live and closes the At the crease card, with ConditionsRow at its right.

```jsx
<FigureLine items={[{ icon: "up", label: "Run rate", value: "3.13" }, { icon: "users", label: "Partnership", value: "57 (101)" }, { icon: "ball", label: "New ball", value: "In 28 ov" }]} />
```

**`tone` on an item (parity round 2, 2026-10-30):** `warning` or `negative` inks the whole item, its icon, label and value, for a figure that is a problem. Tactics · Bowling's totals are a FigureLine of each man's overs, and a man planned over the format's limit keeps the warning ink there (board 10f), as he did when the totals were spans of their own. The colour is not alone: the issue list beside the order names him and says why.

# MetaLine

A line of metadata: the ground and the date, the match and the format, a save's side, year and time. Its items are
divided by thin vertical rules, a 1px `--border-strong` rule with space either side, as the moment cards' band draws
them.

```jsx
<Text role="caption" tone="secondary"><MetaLine items={["1st Test of 3", "Lord's", "Thu 4 Jun", "five days"]} /></Text>
```

**Why (review item 32, the user, 2026-11-23).** The middle dot stops being a separator anywhere in the game. Where it
divided a metadata line in a header, a band, a card or a footer, the items become a list from the presenter and this
part draws the rules, so no screen draws one and no presenter joins a string. Elsewhere the dot gives way to words:
a comma in a heading (*Run rate, Pakistan 1st innings*) and between figures (*Seam 3, spin 1*), an em dash for an
empty mark, a sentence in a feed line. Only a dot ball keeps its "·".

It is inline, spans only, and takes its size and ink from where it sits: put it inside the Text role the line needs.
An empty or missing item is dropped, so a presenter can leave an optional item out by returning nothing for it. The
rules are decoration; a screen reader hears the items with a comma between them.

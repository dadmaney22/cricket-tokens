# Panel

A card with a header. The title is Barlow Condensed 700 at 19px; the aside on the right is a link or a Segmented.

```jsx
<Panel title="Over break" asking aside={<a href="#">More</a>}>...</Panel>
```

`asking` colours the title mint, for the one panel waiting on the player. `flush` removes the body padding for a table that runs to the edge.

**The title is the Panel's own type**, Barlow Condensed 700 at the band size (19px), on the header's `h2`: no Text role sets the display face at that size, and the title is the Panel's whole identity. It trims to one line unless `wrapTitle` is set; a question that must wrap is DecisionCard's.

**Marks beside the title (parity round 2, 2026-10-30).** `icon` leads the title and `trail` follows it, each an Icon name (with `iconLabel`, `trailLabel` its words for a screen reader) or a node, in the secondary ink at the icon size. A pairing's head is the bowler's role icon, "Shaheen Shah Afridi to Joe Root", then the batter's (board 10d). They are marks of who, never a control: an action goes in the aside.

```jsx
<Panel title="Shaheen Shah Afridi to Joe Root" icon="role-swing-bowler" iconLabel="Swing bowler" trail="role-batter" trailLabel="Batter" aside={<Text role="caption">Editing the batter-specific plan</Text>} />
```

**Filling a height (X-35, 2026-11-22).** `fill` is for a panel in a row or a column that has a height to share (the live screen's Last over, Hawk-Eye and Field view under the crease table, board 13): the card takes the height it is given, the header stays put and the body scrolls inside. The body is then a keyboard stop, a region named by the title (`bodyLabel` when the title is not a plain string), so it can be scrolled without a mouse; a screen never wraps a panel in its own scrolling div. `wrapTitle` lets a long title take a second line: a ball's own heading, "Hawk-Eye · 51.6 · Bashir to Masood", in a narrow column.

```jsx
<Panel title="Last over" fill aside={<Link>Commentary</Link>}>...</Panel>
```

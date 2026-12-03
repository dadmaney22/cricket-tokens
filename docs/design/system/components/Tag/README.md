# Tag

The small label for a status, a role, a fact or a count. One part, one tone list, two shapes. The default shape is the **box**, an outlined label with a leading mark: 4px corners, a 1px outline in its own colour, 10.5px at 600. The other is the **pill**, a filled label with no outline and no mark, 11px at 600, for a fact that does not change.

```jsx
<Tag tone="accent">Fit</Tag>
<Tag tone="negative">Injured</Tag>
<Tag tone="warning" mark="triangle">Near limit</Tag>
<Tag tone="accent" mark="none">TEST</Tag>
<Tag>Off-spin</Tag>
<Tag shape="pill" tone="accent">4</Tag>
<Tag onClick={add}>+ 2 wickets in 5 overs</Tag>
```

Six tones, closed: `neutral`, `accent`, `positive`, `negative`, `warning`, `info`. `neutral` is a fact that is not a state (a hand, a role, a league position), `accent` a good state (mint), `positive` a good result (the same mint in the dark theme, green where `accent` is teal), `negative` a problem, `warning` something to watch, `info` neutral news. The earlier box tones (`ok`, `warm`, `neg`, `plain`) are `accent`, `warning`, `negative` and `neutral`.

Two shapes, closed: `box` (the default) and `pill`.

- **Box.** The mark and the word carry the meaning together, so colour is never alone. `mark` is `dot` (the default; `neutral` defaults to `none`), `none`, or one of four shapes (`--chip-mark`): `square`, `triangle`, `diamond`, `star`. A state a player should notice is a box Tag; a state that must survive colour deficiency takes a shape.
- **Pill.** Filled in the tone's wash, never outlined, no mark by default. Low contrast, so a table full of them does not turn into a fruit salad: a format, a count, a league position.

**The action form.** Given `onClick` a Tag is a small bordered action rendered as a button, always the pill's shape, with the shared hover, focus and selection states (`pressed`): the empty states' suggestions ("+ 2 wickets in 5 overs").

**Merged here.** *Decision 2, 2026-10-29:* StatusChip is a box Tag with a shape for a transient state that changes whether you pick a player: injured = `negative`, doubt = `warning` + `triangle`, on duty = `info` + `diamond`, a deal = `accent` + `square`, good = `accent` + `star`. Ration them: if every row carries one, none means anything. FormatBadge is a box Tag in the format's tone with no mark, the abbreviation as its word: TEST `accent`, ODI `info`, T20 `warning`. PositionPill is a pill Tag holding the position and its movement arrow: `neutral`, or `accent` for the places that matter (promotion, qualification); the arrow is a glyph, so direction does not depend on colour. *K4, 2026-11-17:* the pill-shaped label that was a part of its own is this part's pill shape, and its tones are the list above.

**Item 3 of the 2026-11-23 review: no container.** The user: the outlined box read too much like AI and like a warning. The box, its corners, its fill and its glyph marks are gone; a tag is text, 600, at the caption size, with no border, background or padding. Three kinds, closed:

| Kind | Look | Examples |
|---|---|---|
| `state` (default) | The kit line icon for the state (`icon`), then the word, both in the tone's ink | *Injured* (medic, negative), *Doubt* (alert, warning), *On duty* (plane, info), *In form* (trend, accent), *Live* (play, accent), *Result* (check, neutral), *Blocks* (alert, warning), *Planned* (clock, neutral) |
| `reputation` | The word alone in the tone's ink | *Respected* (accent), *Unproven* (info), *Unknown* (neutral) |
| `fact` | The plain word in the primary ink | *TEST*, *ODI*, *T20* |

The icon keeps a state from resting on colour alone, the job the glyph marks did; a neutral tone is the secondary ink. `mark` and `dot` are no longer read. The pill (`shape="pill"`) and the action form (`onClick`) are not part of this decision and stay as they were.

```jsx
<Tag tone="negative" icon="medic">Injured</Tag>
<Tag kind="reputation" tone="info">Unproven</Tag>
<Tag kind="fact">TEST</Tag>
```

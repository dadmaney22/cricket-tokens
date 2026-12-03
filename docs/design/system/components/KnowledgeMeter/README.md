# KnowledgeMeter

How well this player is known at all: four segments, one for each of the game's levels, and the level in words.

```jsx
<KnowledgeMeter level={3} />
<KnowledgeMeter level={2} note="Watched a few times: the figures are an opinion" />
<KnowledgeMeter level={4} note={false} />
```

It explains the stars and the ranges beside it: the same control, the same player data, and only the knowledge differs. Watch him more and the ranges narrow.

**The words are the game's own** (P3-06, 2026-11-03): `ScoutingModel.Describe`'s four, **Barely seen · Watched a few times · Seen enough to judge · Known inside out** (U5-SPEC-20), for `level` 1 to 4, filled from the left. The meter had carried five words of its own (*Unknown, Glimpsed, Watched, Well watched, Known inside out*) over four segments, none of them the game's; a screen using it would have contradicted the profile's line. A `level` of 0 reads as 1.

**Ordered, not measured.** The segments are four steps, never a percentage, so they are the secondary ink on the meter track and never a grading colour. **The words are always printed, in the secondary ink** (they are the only place the level is said, and muted is never the only copy of a value); `note` replaces them with a sentence, and `note={false}` is only for a place where the same words stand beside it. Heard *Knowledge: Seen enough to judge, 3 of 4*; the printed words are not read twice. Pathway's tables (P3-06) carry it in their *Level* column, the profile's Scouting tab beside the ranges.

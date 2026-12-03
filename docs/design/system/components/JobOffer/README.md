# JobOffer

The board's offer, written out as the manager chooses during career setup, and in full on Review: the side and its post, the board's words, the facts of the appointment, the squad's strength, and the board's expectations.

```jsx
<JobOffer team="PAK" name="Pakistan" post="Head coach, all formats, from 1 Jun 2026" band={{ label: "Contender" }}
  quote="This team can beat anyone on its day. The board wants that to happen when it counts."
  facts={[{ label: "Manager", value: "Sam Carter", sub: "Analyst, English" }, { label: "Reputation", value: "Unproven", sub: "A board will give you the job" }]}
  strength={[{ format: "Test", value: 0.6, rank: "6th" }]}
  objectives={[{ importance: "Required", tone: "warning", mark: "triangle", text: "Win the home series", where: "v New Zealand, 5 T20Is" }]} />
```

An organism (Roundel, Tag, FactRow, StarRating, Text). **Before a side is chosen** pass no `team`: the offer is headed "Job offer" and `pending` boxes name the step that fills each missing fact, so nothing is ever blank. **With a side**, a hero in the profile hero's wash (one of the six surfaces allowed it) carries the roundel, the side, the post and the band, then the board's words as a quotation. **Squad strength** is a small table: the format, a StarRating, the world ranking. **Board expectations** list each objective with its importance as a Tag, word and shape together (Required warm with a triangle, Expected info with a diamond, Hoped for plain), and where it is judged; each is an **ObjectiveRow** with no status (P2-04, 2026-11-03), the same row Office › Board lists once the board is judging it. `wide` is Review's form, objectives and strength side by side.

It is a complementary region named by `label`, a readback with no tab stop of its own; it is rewritten as the manager's choices change, and announced politely once per change.

Its children are passed as positional arguments, never as an unkeyed array, so React raises no key warning.

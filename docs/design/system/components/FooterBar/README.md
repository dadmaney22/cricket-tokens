# FooterBar

The bar under a table or a squad. A state on the left (a tick, a warning triangle or a cross in a circle, and a sentence) and the actions on the right.

```jsx
<FooterBar state="Squad selection is fully compliant" note="16 named"><Button variant="primary">Name the party</Button></FooterBar>
<FooterBar tone="pending" state="Not instructed" note="Due Sat 30 May"><Button>Leave it to the groundsman</Button><Button variant="primary">Instruct the groundsman</Button></FooterBar>
```

Five tones, closed: `positive` (a tick on the accent), `warning` (a triangle), `negative` (a cross), `neutral` (a tick in the overlay circle: done, nothing to celebrate) and **`pending`** (P5-07, 2026-11-03): a decision still open, with its date, the clock in the overlay circle, because nothing is wrong and nothing is done yet, which a tick would say. Once answered, the same bar says what was decided in `neutral` ("Instructed: Dry", "You can change it until Sat 30 May"). Where the state changes in place, the bar's state is a polite live region.

The note under the state, and a quiet button or a muted StatusLine in it, use the secondary ink: the muted ink is 4.23:1 on the footer's raised fill.

# OptionRow

A choice that needs a line of evidence beside it: the over break's "who bowls next" (18), each bowler with his figures today and a word on why or why not. Each option is the Button atom's `row`; selected is a row's selection, the key fill and 600. A choice the Laws or the plan rule out stays visible, `disabled`, with its reason in `aside`, so the manager sees why it is not offered.

**`radio`** (P2-04, 2026-11-03) is one option of a radio group, for a choice whose consequences are the evidence: an NOC's three answers, each with what follows from it ("Grant until 31 Jul · Back for the Zimbabwe ODIs; misses the last two weeks of the league"). The row is `role="radio"` with `aria-checked`, a radio mark before the title (filled in the accent when chosen, so the choice is a shape as well as the fill), and `sub` its description (`aria-describedby`), heard after the answer's name. The screen owns the `radiogroup` around them, its name ("Answer"), its one tab stop (the chosen option, or the first) and the arrows; the action that confirms the choice comes after the group. Without `radio` it stays a pressed button, as the over break's bowlers are.

## Keyboard

Only the `radio` form has a walk; the other form is a toggle button (Tab, then Enter or Space), as a button is.

The WAI-ARIA Authoring Practices' **radio group** pattern. The group is **one tab stop**: Tab lands on the chosen row (the first when none is chosen), and the next Tab leaves the group.

| Key | Does |
| --- | --- |
| Down or Right | Move to the next one **and choose it**, going round from the last to the first |
| Up or Left | Move to the previous one and choose it, going round |
| Home, End | Choose the first or the last |
| Space | Choose the one in focus (a no-op when it is already chosen) |

The rows find their group by its `role="radiogroup"`, which stays the screen's; with none around them the arrow keys do nothing.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

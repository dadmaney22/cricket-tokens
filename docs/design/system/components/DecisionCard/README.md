# DecisionCard

A question the match is waiting on, set apart in the warning tint: the question, the one fact it turns on, and its answers. Used where play cannot go on without the manager, such as the follow-on at the innings break.

```jsx
<DecisionCard title="Enforce the follow-on?" variant="suggested"
  answers={[{ label: "Enforce it", suggested: true }, { label: "Bat again" }]}>England are 213 behind.</DecisionCard>
<DecisionCard title="Take the new ball?" answers={[{ label: "Take it" }, { label: "Not yet" }]}>80 overs bowled.</DecisionCard>
```

Two variants, closed:

| Variant | Answers | For |
|---|---|---|
| `equal` (the default) | Every answer the same bordered Button | A question with no answer to lean towards, so neither is nudged |
| `suggested` | The suggested answer the primary Button, the others bordered | A question the captain has an answer to: the follow-on (board 19b). A manager who agrees says "yes, fine" at a glance; one who does not has the other answer beside it, the same size |

The suggestion is a weight, not a colour alone: filled against bordered, with each answer in words. It was decided by the user on 2026-10-30 (DP-92), replacing the earlier rule that every answer carried equal weight. `actions` is still read for a caller that composes its own Buttons. In the app: `kit:DecisionCard Variant="Suggested"`, its items the answers.

## Motion

When it appears it rises in and its outline pulses once, gently (`--duration-moment`); never a loop. Times run by `--motion-scale`. Reduced motion: the card and its outline in place, no pulse.

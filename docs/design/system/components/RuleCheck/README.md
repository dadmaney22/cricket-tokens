# RuleCheck

A rule the selection has to satisfy.

```jsx
<RuleCheck count="16 / 15 min." requirement="At least fifteen players named" met />
<RuleCheck count="1 uncapped" requirement="The board asked for two" met={false} objective />
```

'objective' is the distinction the component exists for: a RULE is something the game will refuse, an OBJECTIVE is something the board asked for. Failing an objective is allowed, so it is a warning and never an error.

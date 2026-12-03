# Pip

One delivery as a 26px circle, the figure inside saying what happened.

```jsx
<Pip outcome="boundary">4</Pip>
<Pip outcome="wicket" />
<Pip outcome="run" small>1</Pip>
```

`dot` is neutral, `run` a darker neutral, `boundary` mint, `wicket` red: the four the plan names. The timelines draw two more, `extra` (blue tint) and `pending` (a dashed empty circle for a ball not yet bowled). `small` (24px) is the ball-feed row's. The number or letter inside always says what happened, so colour is never alone.

## Motion

`className` is the composing part's hook: ScoreBand marks the over's newest pip arriving.

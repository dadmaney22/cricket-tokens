# PlayerPreview

A player on hover over his name anywhere in match day: who he is, a few record figures, his recent form, and the analyst's opinion as **ranges, never points**, with where the opinion came from and how well he is known. It is the way into his profile, not a copy of it.

```jsx
<PlayerPreview initials="JR" name="Joe Root" sub="RHB, ROS, 35" figures={[{ label: "Tests", value: 150 }]} report={[{ label: "Against spin", value: "17–20", tone: 1, key: true }]} source="Analyst report, knowledge: good" />
```

## Keyboard

A **hover card**, so it follows the authoring practices' tooltip and non-modal dialog, not the modal one: it appears beside the screen and **takes no focus and traps none**, because stealing focus from a pointer user would be worse than the gap.

- **Escape**, from inside the card or (the screen passes the same `onClose`) from the control that opened it, dismisses it.
- **Tab** reaches its actions, if it has any, in order.

Proved by `src/Cricket.Web/tests/kit/dialogs.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Motion

Waits `--delay-hover` before it fades and rises in, so sweeping the pointer across a table does not flicker it. Reduced motion keeps the wait and drops the fade.

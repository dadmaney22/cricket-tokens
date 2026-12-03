# Stepper

A small whole number set with − and +: a spell's overs, a field count, a phase's length. The arrow keys work on the number and the buttons disable at the limits. It is also the keyboard route for anything resized by dragging (an OverTimeline span).

```jsx
<Stepper label="Length of the spell" value={12} min={1} max={20} unit="ov" onChange={setLength} />
```

The `label` names the group and the spinbutton inside it, so a screen reader that lands on the number hears what it counts.

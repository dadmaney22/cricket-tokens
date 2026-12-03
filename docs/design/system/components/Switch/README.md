# Switch

An on/off setting that takes effect at once. A 34 by 18px track with a round knob; on is a mint-tinted track with a mint knob that has moved right.

```jsx
<Switch label="Take the new ball when due" checked={on} onChange={toggle} />
<Switch label="Simple view" size="small" checked />
```

Two sizes, closed: `regular`, and `small`, the quiet switch for a view preference (*Simple view* on At the crease), so it does not compete with the screen's real decisions. A real checkbox with the switch role, and the label always shows. `block` pushes the switch to the far edge of a row. Focus is the shared ring.

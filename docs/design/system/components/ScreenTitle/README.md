# ScreenTitle

A screen's own title under the header band: the name in display type, one line under it, and the screen's primary action at the right (Tactics · *Save tactics*; the innings break's "End of England's first innings"). The line states one fact, never narration, in the Text atom's `small` role (13px, secondary).

```jsx
<ScreenTitle title="Tactics" line="Individual instructions override the team plan." actions={<Button variant="primary">Save tactics</Button>} />
```

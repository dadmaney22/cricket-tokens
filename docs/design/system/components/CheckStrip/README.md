# CheckStrip

A row of readiness checks: each area ready, or what needs fixing, with a way straight there. Tops Tactics · Overview ("Before the toss"). It reports facts, never a completion meter.

```jsx
<CheckStrip items={[{ area: "Batting", ok: true, text: "5 batters with their own approach" }, { area: "Fields", ok: false, text: "3 behind square leg", action: <Button variant="quiet">Fix</Button> }]} />
```

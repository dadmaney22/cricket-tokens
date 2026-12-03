# GlassRail

One panel beside the dock in Sit back, on glass over the scene: a head with the title, a maximise button and a close button, and a body that scrolls inside itself.

```jsx
<GlassRail title="Scorecard" width="table" maximised={max} onMaximise={() => setMax(!max)} onClose={close}>
  ...what the rail holds...
</GlassRail>
```

| `width` | Is | For |
|---|---|---|
| `default` | `--rail-width`, 460 | Players, Commentary, Tactics, Conditions |
| `wide` | `--rail-width-wide`, 520 | Stats |
| `table` | `--rail-width-table`, 740 | Scorecard: the full table never scrolls sideways |

`maximised` fills the room the frame gives it, and the maximise button turns into Restore. The rail owns no content and no state: the screen says which rail is open and whether it is maximised.

**Motion.** The rail arrives over `--duration-enter` and changes width over `--duration-move`, both scaled by `--motion-scale`, so under reduced motion neither moves.

**Keyboard.** Opening moves focus to the head; Escape closes; the screen returns focus to the dock button that opened it. Each button says what it does and to which panel ("Maximise the Scorecard panel", "Close the Scorecard panel"). The body is one tab stop, so a keyboard reader can scroll it.

Glass: the system's `Surface` `glass`, so it blurs the scene behind it and is opaque under `prefers-reduced-transparency`.

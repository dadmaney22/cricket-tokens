# Surface

The ground a part sits on, in five steps, closed.

```jsx
<Surface padded>A block of content</Surface>
<Surface variant="overlay" padded>A menu</Surface>
<Surface padded tone="warning">Near the limit</Surface>
```

| Variant | Fill | Edge | Corners | For |
|---|---|---|---|---|
| `card` | `--surface-panel` | 1px `--border` | `--radius-large` | A block of content on the canvas |
| `panel` | `--surface-panel` | none | none | A section inside a card, a rail's body: it shares its parent's edge |
| `raised` | `--surface-raised` | 1px `--border` | `--radius-medium` | A block standing up from a card: a chosen tile, a modal's foot |
| `overlay` | `--surface-overlay` | 1px `--border-strong` | `--radius-medium` | Above the page: a menu, a popover, a modal |
| `outline` | none | 1px `--border` | `--radius-medium` | A small block that sits on a card and only needs its edge: a figure's tile |

`padded` gives `--pad-card` on every side. `tone` (`negative`, `warning`) swaps the edge for a state colour; a word inside should say the state too, because the edge alone is colour. No shadow anywhere: elevation is the fill and the edge. Surface is the only ground: the bordered container it replaced (K4, 2026-11-17) was `card` with that edge, and Panel (a card with a titled header, a molecule) and Tile (an `outline`, or a `card` for the innings tile) draw through it. In the app: `Border.Card`, `Border.Panel`, `Border.CardSection`.

## The motion ideation's kit batch

**Glass** (`variant="glass"`; the kit batch from the motion ideation, board Aerial25D, 2026-11-23): a translucent card over the ground in a rail, the ground blurred behind it (`--surface-glass-blur`), a larger curve (`--surface-glass-radius`), a soft shadow and a faint top highlight. Every value is a component token (`--surface-glass-*`). Under `prefers-reduced-transparency` it is drawn opaque, as surface-raised. Blur and shadow are allowed on glass by the user's ruling of 2026-11-24. The glass is the raised surface at **82%** (`--glass`), raised from 75% on 2026-11-25 by the user's ruling: 82% is the least at which secondary ink on the glass is 4.5:1 over pure white (4.53:1; primary ink 8.07:1), so text on glass may be primary or secondary ink over anything the scene can put behind it. Muted ink is still not for glass.

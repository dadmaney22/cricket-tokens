# SceneFrame

The layout of Sit back: the scene fills the window and the controls lie over it in glass.

```jsx
<SceneFrame
  label="Sit back"
  scene={<AerialGround ... />}
  title={<Surface variant="glass" padded>England v Australia, 1st Test</Surface>}
  controls={<Segmented variant="pill" ... />}
  dock={<Dock items={items} value={rail} onChange={setRail} />}
  rail={rail ? <GlassRail title="Scorecard" width="table" onClose={() => setRail(null)}>...</GlassRail> : null}
  band={<ScoreBand ... />}
  line={<Text role="caption">Root drives through cover, four.</Text>}
  word={<MomentWord>Four</MomentWord>}
  maximised={maximised} />
```

| Slot | Sits |
|---|---|
| `scene` | Behind everything, filling the frame |
| `title` | Top left, on its own chip. Left out while a rail is maximised |
| `controls` | Top right |
| `dock` | Down the left |
| `rail` | Beside the dock |
| `band`, `line` | The bottom, band over line |
| `word` | The centre, over the scene and under everything on the glass: an open rail covers it. Never takes a click, hidden from a screen reader (the line says it) |

**The rail and the band are rows of one grid**, so the rail always ends a fixed gap above the band whatever its height, open or folded, with nothing measured and no style written from script. `maximised` gives the rail the window's width less the dock. The frame places things; it moves nothing, and a rail's own width is what animates.

It is a template: it holds no state and draws no figure of its own.

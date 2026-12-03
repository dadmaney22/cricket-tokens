# Ground

The field set, and where the shots went.

```jsx
<Ground
  sides
  fielders={[
    { x: 0.5, y: 0.26, label: "WK", keeper: true },
    { x: 0.44, y: 0.26, label: "1sl" },
    { x: 0.22, y: 0.5, label: "pt" },
  ]}
  shots={[{ angle: 40, runs: 4 }, { angle: 150, runs: 1 }]} />
```

**The keeper's end is at the top** and the bowler's at the foot, so a right-hander's off side is on the left: the view a captain has setting a field, and the way boards 11 to 11b and the live rail draw every field (the user's decision of 2026-10-30, DP-95; the Ground drew the bowler at the top until then). Fielders' `x` and `y` are given in that frame. The drawing turns the engine's frame half a circle and never mirrors it, so a left-hander's field (mirrored by the game before it is drawn) still reads the right way round; `leftHanded` only swaps the words of `sides`. Shots are spokes from the striker's stumps at the top of the pitch: `angle` 0 straight back past the bowler, 90 square on the off side. The wagon wheel (WagonWheel) is a different part and keeps the bowler at the top, as its boards draw it.

The keeper (`keeper`) is the accent dot and every other man the text colour, as the boards draw them. `sides` writes "Off side" and "Leg side" at the ground's foot, each on its own side (board 11).

Drawn from the same event stream the engine resolves the cricket with, rather than an approximation of it. Placings are checked against FieldingRestrictions before they are offered — an illegal field is refused whoever proposed it, the manager included.

## Sectors

```jsx
<Ground sectors={[{ label: "Mid-off", value: 22, weight: 0.71 }, { label: "Cover", value: 31, weight: 1, peak: true }, …]} shots={shots} />
```

`sectors` shades the ground in wedges that radiate from the striker's stumps, where the spokes start, and end each on the rope, so a stroke lands on the edge of its own wedge rather than short of it or past it. A sector is `{ from, to, label, value, weight, peak }`: `from` and `to` are in the shots' own angle (0 straight back past the bowler, 90 square on the off side; an equal split of the circle when they are left out, so eight sectors from 0 are the wagon wheel's Mid-off to Mid-on); `weight`, 0 to 1, is the sector's runs against the busiest's, and 0 draws no wedge; `value` is the figure, printed under the name beyond the rope; `peak` lights it in the accent. The tint is the design's ramp, 3% for any scoring up to a fifth for the busiest, faint enough that the spokes still read; the edges are the divider's. **The part adds no run and picks no peak**: the game counts the figures and sends them. A left-hander's sectors, like his fielders, are given already turned. A ground with sectors makes room for their words, so it is drawn a little smaller in the same box; one without them is unchanged. The figures are in the drawing's text, but a table of them stays the way to read them.

## The replay frame

```jsx
<Ground fielders={field} frame={{ phase: "Stroke", ball: { x: .3, y: .16 }, height: 6, pitched: true, trail, fielder: { x: .3, y: .72 } }} />
```

`frame` is one instant of a delivery drawn over the ground, the app's `DeliveryFrame`. Positions are `{ x, y }` in the same 0 to 1 frame as the fielders, the keeper's end at the top. **The trail** is a muted line through the ball's path so far. **Once it has bounced** (`pitched`) a warning ring marks the trail's second point, where it pitched: the thing a bowler is judged on, so it stays on screen. **A fielder converging** on the ball (`fielder`, one or several) is an accent dot. **In the run-up** (`phase: "RunUp"`) the bowler is a negative dot and the ball is not drawn (the batters are); **from the release** the ball is a text-coloured dot whose size is its height (radius 2.6 plus 0.32 a metre, to 12), the convention every top-down replay uses and the only one that survives two dimensions. It is drawn after the fielders, so no man hides the ball.

**The batters** (`frame.batters`, item 21 of the review of 2026-11-23) are the striker and the non-striker at that instant, `{ x, y, striker, out, label }` in the same frame. Each is a **hollow ring** in the text colour, so a batter reads apart from the fielders' filled dots by shape and not only by colour; a batter who is **out** is the same ring dashed in the faint text colour. They are drawn in every phase, the run-up included, since they stand at their creases from the start; the screen moves them along the pitch as they run. **`frame.runs`** is the runs completed by then, written beside the pitch ("2 runs") while it is above 0. Both arrive counted and placed by the game: the part counts no run and decides no end. The figure is an image, so the batters are also said in a description it points to (`aria-describedby`): "Batters: striker; non-striker, out. 1 run completed.", each with its `label` first when the screen gives one.

```jsx
<Ground fielders={field} frame={{ phase: "Fielding", ball, batters: [{ x: .49, y: .55, striker: true }, { x: .51, y: .44 }], runs: 1 }} />
```

**The part draws an instant and owns no clock.** The screen steps the frame (the game's `DeliveryPath`, sampled by time) and holds it still under `prefers-reduced-motion`. The ground's accessible name stays the `label` given, which is not re-announced per frame: what happened in the delivery is the screen's sentence beside it.

## Moving the fielders

```jsx
<Ground fielders={field} onMove={(index, { x, y }) => game.move(index, x, y)} />
```

With `onMove` the field can be rearranged, as the app's field editor does. **The part decides nothing about the field.** A drag or a keyboard drop calls `onMove(index, { x, y })` once, with the fielder's index in `fielders` and where he was put down, in the fielders' own 0 to 1 frame, kept inside the ground. The game snaps the spot to its nearest named position, refuses an illegal field whoever proposed it (FieldingRestrictions) and sends the new `fielders` back. A fielder with `fixed` is never picked up.

**Pointer.** A press within `grip` pixels of a fielder (10, as the app's) picks up the nearest one in reach; a ring follows the pointer and the man is drawn at the drop; letting go calls `onMove`. Escape, or the pointer being taken away, puts him back and calls nothing. Touch works (the figure takes no scrolling gestures).

**Dragging is never the only way, so there is a keyboard path.** The men are **one tab stop**: Tab lands on the first (or the last one focused), and the next Tab leaves the ground.

| Key | Does |
| --- | --- |
| Left, Up, Right, Down | Move focus to the previous or next fielder (a list, not a plane; it does not wrap) |
| Home, End | First or last fielder |
| Enter, Space | Pick the focused fielder up (`aria-pressed` true) |
| Arrow keys, once picked up | Move him by `step` of the ground (0.02); Shift takes five steps |
| Enter, Space, once picked up | Put him down: calls `onMove` with where |
| Escape, Tab, or focus leaving | Put him back, calling nothing |

Each fielder is a button named by his label (the keeper "wicketkeeper" too) and described by how the keys work. What is done is announced politely: "Picked up 1sl", "Put down 1sl", with the `describe(index, { x, y })` sentence appended when the screen has one ("Nearest position: gully"). With `onMove` the figure is a group instead of an image, because an image may not hold controls; without it nothing here is drawn or focusable and the ground is the image it was.

Proved by `src/Cricket.Web/tests/kit/ground.test.tsx` through the part, in React strict mode, with axe-core finding no serious or critical violation: a drag from pick-up to drop, the escape, the grip radius, and the whole keyboard walk.

## Motion

A fielder is followed by his position's name across two fields, so when the field changes each one glides to his new place over `--duration-move`, his label with him. One the manager is dragging follows the pointer with no glide. Reduced motion: drawn in the new field.

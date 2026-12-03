# AerialGround

The ground seen from above in 2.5D, turning through 360 degrees, with one ball drawn on it. The scene of Sit back (the user's board "Sit back from above"; `docs/pm/sit-back-spec.md` section 6).

```jsx
<AerialGround
  dimensions={{ square: 64, straight: 71 }}
  teams={{ batting: "ENG", fielding: "AUS" }}
  field={[
    { id: "wk", x: 0.2, z: -19, role: "keeper", label: "Keeper", name: "Carey" },
    { id: "1sl", x: -3.2, z: -18.6, label: "First slip", name: "Smith" },
    { id: "bowl", x: 0.6, z: 28, role: "bowler", label: "Bowler", name: "Cummins" },
  ]}
  crease={[
    { id: "s", x: -0.4, z: -9.4, striker: true, name: "Root" },
    { id: "n", x: 1.2, z: 9.3, striker: false, name: "Brook" },
  ]}
  frame={frame}
  path={path}
  outcome={{ boundary: 4 }}
  rotation={rotation}
  onRotate={setRotation}
  label="The ground from above. England batting; Cummins bowling to Root."
  describe="Keeper. First slip. Root on strike, Brook at the other end." />
```

**The first part that draws on a canvas.** A ground with a town round it, a crowd of thousands and a ball in flight is past what SVG marks do well. A screen may not hold a canvas, so the drawing lives here, on one `<canvas>` with Canvas 2D and no library.

## What comes from the match, and what is decoration

Drawn from the match, and so must be right: the rope (an ellipse of the venue's own boundaries), the pitch, its creases and stumps, every fielder where the game put him with the keeper marked, the bowler, the two batters, the ball, the one fielder chasing it, and what the ball came to. Everything is in **metres, in the ground's own frame**: `x` across, `z` along the pitch with its middle at 0, `y` up. The game turns its striker-relative coordinates into this frame before handing them over, so the town and the stands stay put and the players change ends. **The part derives no cricket**: it draws what it is given.

Decoration, which never contradicts the match: the stands, the crowd, the town, trees, roads and cars; the mowing stripes and the pitch's wear; the light of the day, the floodlights, rain and the covers. It is laid out from a **fixed seed**, never `Math.random`, so the same props draw the same picture every time. It is the same for every ground: the game models no surroundings.

## The ball, and the clock

`frame` is one instant of a delivery, already interpolated by the screen, and `path` the whole of the ball's path. **The part owns no clock for the ball**, like `Ground`: it draws the instant it is handed. It runs a frame loop only for what is its own: easing a turn, the fielders' glide when the field changes (the change of ends), the crowd's wave after a four or six, and falling rain. `still` and `paused` stop that loop.

`outcome` is drawn only once the frame has reached it: a four or six marks the rope where the ball crossed and starts the crowd's wave from there; `stumps` breaks the striker's stumps; `caughtBy` rings the catcher in the negative colour; `dropped` rings the fielder the ball reached in the warning colour. A batter the game has marked out is drawn dashed.

## The still form

With `still` (reduced motion) a ball is never played: the whole of it is drawn at once and held. The path from the hand to where it pitched and on to the bat is one line, with the bounce a ring; the stroke is a second line from the bat to where the ball stopped, in the outcome's colour, with a dot at its end; the chasing fielder stands where he reached, with a short dashed line back to where he started; the batters stand at the ends they finished at. Nothing fades, blinks or slides. A screen passes the delivery's last frame.

## Telling people apart

By shape as well as colour. A batter stands on a ring: the striker's solid and in the accent, his partner's hollow and in the text colour. A fielder has none. The keeper wears a second ring round his cap. Caps take the two sides' colour tokens (`teams`). The ball has a light edge, so it reads on the grass whatever its own colour. Resting the pointer on a person for `--delay-hover`, or moving the keyboard ring to him, names him in a small label: "Second slip, Root".

## Turning, and the keyboard

`rotation` is controlled, in degrees; the part eases to the value it is given. A sideways drag asks for a turn (`onRotate`). The scene is one tab stop:

| Key | Does |
|---|---|
| Left, Right | Turns the ground 15 degrees |
| Home | Back to `home` |
| Down, Up | Moves a ring through the people on the field and says each one politely |
| Enter | Chooses the ringed person (`onPick`); with no ring and a ball in flight, asks to skip it (`onSkip`) |
| Escape | Leaves the ring |

No single-letter keys. Tilt is fixed.

## Text

The figure is an image with a name (`label`) and a longer description (`describe`) the screen writes: who is batting and bowling, the field in words, the men at the crease. Play itself is spoken by the screen's own line of commentary, never by this part, and nothing here names a result.

## No canvas

Where a 2D context cannot be had, the part draws `fallback` (the flat `Ground`, which the screen supplies) in the same box and calls `onUnavailable` once.

## Tokens

Every colour is a token, read with `getComputedStyle` and again when the theme changes.

| Drawn | Token |
|---|---|
| Behind everything; the umpires' caps; shadows | `--surface-canvas` |
| The town's ground; the darker trees | `--outfield` |
| The grass; the lighter trees | `--outfield-border` |
| Roads, walls, a roof | `--surface-overlay` |
| The concourse, a stand's row | `--surface-raised` |
| A stand's other row | `--surface-panel` |
| Lit walls, roofs, the boards, the towers, cars | `--border-strong` |
| A roof, cars | `--text-muted` |
| The crowd | `--ball-1` to `--ball-5`, `--text-secondary` |
| Lines, stumps, shirts, the white ball, the ball's edge, the lamps, stripes | `--text-primary` |
| The covers, cars | `--text-secondary` |
| The pitch; dust | `--pitch-strip` |
| The pitch's wear | `--pitch-surface` |
| The red ball | `--scene-ball-red` |
| The evening's light | `--scene-evening` |
| The night's light; a wet outfield | `--scene-night` |
| Rain | `--scene-rain` |
| The striker's ring; a boundary's stroke and the rope's mark | `--accent` |
| A wicket's stroke, broken stumps, the catcher's ring | `--negative` |
| A drop's ring; the bounce in the still form | `--warning` |
| A stroke for runs | `--pip-run` |
| A side's cap | `--team-<code>` (the fielding side falls back to `--info`, the batting side to `--accent`) |

Lengths that are the picture's own geometry (metres, the tilt, the projection) are named constants in the source. `--duration-move` times the field's glide and `--delay-hover` the label.

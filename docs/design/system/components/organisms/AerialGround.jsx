import React from "react";

/* THE AERIAL GROUND — the ground seen from above in 2.5D, turning through 360 degrees, with one ball drawn on it.

   The scene of Sit back (the user's board "Sit back from above", Aerial25D; docs/pm/sit-back-spec.md section 6). It is
   the first part in the system that draws on a <canvas>, because a ground with a town round it, a crowd of thousands
   and a ball in flight is past what SVG marks do well; a screen may not hold a canvas, so the drawing lives here.

   WHAT IS DRAWN FROM THE MATCH, AND MUST BE RIGHT
   - the rope: an ellipse with the venue's own square and straight boundaries (`dimensions`, metres);
   - the pitch, its creases and both sets of stumps: 20.12 m between the stumps, creases 1.22 m in front of them;
   - every fielder where the game put him (`field`, metres, the keeper marked), the bowler and two umpires;
   - the two batters (`crease`), and both of them running when the ball's `frame` says so;
   - the ball: where `frame` has it, its height its lift off the grass, its path so far a trail;
   - the one fielder chasing it (`frame.fielder`);
   - a wicket (`outcome.wicket`), the stumps broken when the ball hit them (`outcome.stumps`), a four or six
     (`outcome.boundary`): each shown only once the frame has reached it.
   Positions are in the ground's own frame, in metres: x across the ground, z along the pitch with its middle at 0,
   and y up. The game turns its striker-relative coordinates into this frame before handing them over, so the town
   and the stands stay put and the players change ends. THE PART DERIVES NO CRICKET: it draws what it is given.

   WHAT IS DECORATION, AND NEVER CONTRADICTS THE MATCH
   The stands, the crowd, the town, the trees, the roads and the cars; the mowing stripes and the pitch's wear; the
   light of the day (`ambience.light`), the floodlights (`ambience.lights`), rain and the covers (`ambience.rain`,
   `ambience.covers`). It is laid out from a FIXED SEED (never Math.random), so the same props draw the same picture
   every time, which is what lets a render be compared with the board. It is the same for every ground: the game
   models no surroundings.

   THE PART OWNS NO CLOCK FOR THE BALL, like Ground: the screen hands it the `frame` to draw, already interpolated,
   and the part draws that instant. It runs a frame loop only for what is its own: easing a turn of the ground, the
   fielders' glide when the field changes (the change of ends), and the crowd's wave after a four or six. `still`
   (reduced motion) and `paused` stop that loop: the picture is drawn once and held.

   THE STILL FORM (reduced motion; the user's ruling R3). With `still`, a ball is never played: the whole of it is
   drawn at once and held. The path from the hand to where it pitched and on to the bat is one line, the bounce a
   ring; the stroke is a second line from the bat to where the ball stopped, in the outcome's colour, with a dot at
   its end; the chasing fielder stands where he reached, a short line back to where he started; the batters stand at
   the ends they finished at, with the runs beside the pitch; a wicket breaks the stumps or rings the catcher and
   draws the batter dashed; a four or six marks the rope where it crossed. Nothing fades, blinks or slides.

   TELLING PEOPLE APART (the user's ruling R4). Fielders and batters are told apart by shape as well as by colour:
   a batter stands on a ring (the striker's in the accent and solid, the non-striker's in the text colour and
   hollow), a fielder has none; the keeper wears a second ring round his cap. Caps take the two sides' colours
   (`teams`). The ball has a light edge, so it reads on the grass whatever its own colour. Hovering a person for
   --delay-hover, or moving the keyboard ring to him, names him in a small label ("Second slip, Root").

   TURNING. `rotation` (degrees) is controlled: the part asks for a turn with `onRotate` and eases to the value it is
   given over --duration-move. A sideways drag turns the ground; with focus on the scene (one tab stop) Left and
   Right turn it 15 degrees and Home puts it back to `home`. Up and Down move a ring through the people on the
   field and say each one politely; Escape leaves it. Enter while a ball is in flight asks to skip it (`onSkip`).
   No single-letter keys. Tilt is fixed (the board's 0.86), the user's ruling R8(d).

   TEXT. The figure is an image with a name (`label`) and a longer description (`describe`) the screen writes: who
   is batting and bowling, the field in words, the men at the crease. Play itself is spoken by the screen's own
   line of commentary, never by this part, and nothing here names a result.

   NO CANVAS. Where a 2D context cannot be had, the part draws its `fallback` (the flat Ground, which the screen
   supplies) in the same box and calls `onUnavailable` once. Play is unaffected, because the picture never gated it.

   Every colour is a token, read once with getComputedStyle and again when the theme changes; the README lists
   them. Sizes that are the picture's own geometry (metres, the tilt, the projection) are named constants here. */

/* ---- the picture's own geometry ----------------------------------------------------------------------------- */

const TILT = 0.86;          /* how far the ground is squashed up the screen: the board's fixed tilt */
const LIFT = 0.35;          /* how far a metre of height lifts a point, as a share of a metre across */
const SWELL = 0.006;        /* how much nearer (larger) a point reads for each metre it is off the ground */
const SPAN_ACROSS = 290;    /* metres of town the picture shows across, at any size */
const SPAN_DOWN = 182;      /* and down */
const CENTRE_DOWN = 0.4725; /* the pitch's middle sits a little above the centre, clear of the band at the foot */

const HALF_PITCH = 10.06;   /* stumps to the pitch's middle: half of 20.12 m */
const CREASE = 1.22;        /* the popping crease in front of the stumps */
const PITCH_HALF_WIDTH = 1.525;
const STUMP_HEIGHT = 0.71;
const STUMPS = [-0.115, 0, 0.115];
const INNER_RING = 27.4;    /* the fielding circle, drawn as dots */

const GRASS_BEYOND_ROPE = 4.4;  /* the grass runs on past the rope to the boards */
const BOARDS = 1.2;             /* the advertising boards' ring */
const STAND_DEPTH = 28;         /* how far back the stands go */
const STAND_STEP = 0.55;        /* one row of seats */
const STAND_RISE = 0.95;        /* metres up per metre back */
const TOWER_OUT = 26;           /* the floodlight towers stand this far beyond the grass */
const TOWER_HEIGHT = 40;

const PERSON_BODY = 1.9;    /* a person is a line from the feet to here, and a head above it */
const PERSON_HEAD = 3.0;
const TURN_KEY = 15;        /* degrees a key turns the ground */
const GRIP = 16;            /* how near the pointer must be to a person to name him, in pixels */

/* ---- seeded decoration: the same town and the same crowd every time ----------------------------------------- */

function lcg(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/* The town, the trees and the cars, in metres, from one seed. `clear` is how far out the stands reach. */
function layTown(clear) {
  const rnd = lcg(1234567), buildings = [], trees = [], cars = [];
  const inner = clear + 30, ringRoad = clear + 16;
  for (let gx = -260; gx <= 260; gx += 36) for (let gz = -260; gz <= 260; gz += 36) {
    const x = gx + (rnd() - 0.5) * 8, z = gz + (rnd() - 0.5) * 8, far = Math.hypot(x, z), skip = rnd() < 0.3;
    const w = 14 + rnd() * 14, d = 12 + rnd() * 14, low = 6 + rnd() * 14, high = 10 + rnd() * 40, roof = (rnd() * 3) | 0, lit = rnd();
    if (far < inner || far > 300 || Math.abs(x) < 16 || Math.abs(z) < 16 || skip) continue;
    buildings.push({ x, z, w, d, h: far < inner + 38 ? low : high, roof, lit });
  }
  for (let i = 0; i < 360; i++) {
    const a = rnd() * Math.PI * 2, far = inner - 10 + rnd() * 170, x = Math.cos(a) * far, z = Math.sin(a) * far, r = 2.6 + rnd() * 2.6, kind = (rnd() * 2) | 0;
    if (Math.abs(x) < 9 || Math.abs(z) < 9) continue;
    if (buildings.some((b) => Math.abs(b.x - x) < b.w / 2 + 6 && Math.abs(b.z - z) < b.d / 2 + 6)) continue;
    trees.push({ x, z, r, kind });
  }
  for (let i = 0; i < 26; i++) {
    const a = rnd() * Math.PI * 2, lane = rnd() < 0.5 ? -2 : 2, kind = (rnd() * 3) | 0;
    cars.push({ x: Math.cos(a) * (ringRoad + lane), z: Math.sin(a) * (ringRoad + lane), kind });
  }
  return { buildings, trees, cars, ringRoad };
}

/* The crowd: one seat each, on the stands' rows, from one seed. `a` and `b` are the grass's half-widths. */
function layCrowd(a, b) {
  const rnd = lcg(7654321), seats = [];
  for (let i = 0; i < 4800; i++) {
    const row = Math.floor(rnd() * (STAND_DEPTH / STAND_STEP - 4)), back = 1.6 + row * STAND_STEP, at = rnd() * Math.PI * 2, shade = (rnd() * 6) | 0;
    seats.push({ x: Math.cos(at) * (a + back), z: Math.sin(at) * (b + back), y: back * STAND_RISE, at, shade, row });
  }
  seats.sort((m, n) => m.row - n.row);
  return seats;
}

/* ---- tokens ---------------------------------------------------------------------------------------------------- */

/* Every colour the canvas draws with, by the token it is read from. Most are the system's own: the ground is the
   outfield the flat Ground paints, the pitch its pitch, the town and the stands the surfaces a panel is made of, the
   crowd the six ball colours (a categorical set that is safe for colour-blind eyes), the people the primary ink.
   Four are the scene's own, because nothing else in the system is a cricket ball or the colour of the sky:
   --scene-ball-red, --scene-evening, --scene-night and --scene-rain. The README lists them all; a kit test asserts
   each resolves. */
const TOKENS = {
  void: "--surface-canvas", town: "--outfield", road: "--surface-overlay", concourse: "--surface-raised",
  wallA: "--surface-overlay", wallB: "--border-strong", roof0: "--border-strong", roof1: "--text-muted", roof2: "--surface-overlay",
  tree0: "--outfield-border", tree1: "--outfield", car0: "--text-secondary", car1: "--text-muted", car2: "--border-strong",
  standA: "--surface-raised", standB: "--surface-panel", standTop: "--surface-overlay",
  crowd0: "--ball-1", crowd1: "--ball-2", crowd2: "--ball-3", crowd3: "--ball-4", crowd4: "--ball-5", crowd5: "--text-secondary",
  boards: "--border-strong", grass: "--outfield-border", stripe: "--text-primary", square: "--text-primary",
  pitch: "--pitch-strip", wear: "--pitch-surface", line: "--text-primary", stump: "--text-primary",
  shirt: "--text-primary", umpire: "--surface-canvas", shadow: "--surface-canvas", ballRed: "--scene-ball-red", ballWhite: "--text-primary", ballEdge: "--text-primary",
  tower: "--border-strong", lamp: "--text-primary", evening: "--scene-evening", night: "--scene-night", rain: "--scene-rain", cover: "--text-secondary", dust: "--pitch-strip",
  accent: "--accent", text: "--text-primary", faint: "--text-faint", negative: "--negative", warning: "--warning", info: "--info", run: "--pip-run",
};

function readTokens(el) {
  const css = getComputedStyle(el), out = {};
  Object.keys(TOKENS).forEach((k) => { out[k] = css.getPropertyValue(TOKENS[k]).trim() || "#808080"; });
  out.move = parseFloat(css.getPropertyValue("--duration-move")) || 220;
  out.hover = parseFloat(css.getPropertyValue("--delay-hover")) || 300;
  return out;
}

function teamColour(el, code, fallback) {
  if (!code) return fallback;
  const v = getComputedStyle(el).getPropertyValue("--team-" + String(code).toLowerCase()).trim();
  return v || fallback;
}

/* ---- the projection -------------------------------------------------------------------------------------------- */

/* A view: where the pitch's middle is on the canvas, how many pixels a metre is, and how far the ground is turned. */
function viewOf(width, height, degrees) {
  const s = Math.max(width / SPAN_ACROSS, height / SPAN_DOWN), rad = (degrees * Math.PI) / 180;
  return { cx: width / 2, cy: height * CENTRE_DOWN, s, cos: Math.cos(rad), sin: Math.sin(rad), width, height };
}

/* A point in metres (x across, y up, z along the pitch) on the canvas. Oblique, with a little swell for height. */
function project(v, x, y, z) {
  const xr = x * v.cos - z * v.sin, zr = x * v.sin + z * v.cos, f = 1 + y * SWELL;
  return [v.cx + xr * v.s * f, v.cy + zr * v.s * TILT * f - y * v.s * LIFT];
}

/* Sets the context to draw in metres on the ground plane, lifted to height y. */
function onGround(g, v, dpr, y) {
  const f = 1 + (y || 0) * SWELL, s = v.s * f;
  g.setTransform(dpr * s * v.cos, dpr * s * TILT * v.sin, -dpr * s * v.sin, dpr * s * TILT * v.cos, dpr * v.cx, dpr * (v.cy - (y || 0) * v.s * LIFT));
}

function onScreen(g, dpr) { g.setTransform(dpr, 0, 0, dpr, 0, 0); }

/* ---- drawing: the parts that do not change with the ball ---------------------------------------------------- */

/* The outfield, the square, the pitch, its lines, the rope and the circle, drawn once in metres on a canvas of its
   own (8 pixels a metre) and laid on the ground each frame. */
function paintField(doc, t, dims) {
  const a = dims.square + GRASS_BEYOND_ROPE, b = dims.straight + GRASS_BEYOND_ROPE, half = Math.ceil(Math.max(a, b) + BOARDS + 2), px = 8;
  const tex = doc.createElement("canvas");
  tex.width = half * 2 * px; tex.height = half * 2 * px;
  const f = tex.getContext("2d");
  if (!f) return null;
  f.setTransform(px, 0, 0, px, half * px, half * px);
  f.fillStyle = t.boards; f.beginPath(); f.ellipse(0, 0, a + BOARDS, b + BOARDS, 0, 0, Math.PI * 2); f.fill();
  f.fillStyle = t.grass; f.beginPath(); f.ellipse(0, 0, a, b, 0, 0, Math.PI * 2); f.fill();
  f.save(); f.beginPath(); f.ellipse(0, 0, a, b, 0, 0, Math.PI * 2); f.clip();
  f.fillStyle = t.stripe; f.globalAlpha = 0.05;
  for (let i = -12; i < 12; i += 2) f.fillRect(i * 8, -half, 8, half * 2);
  f.globalAlpha = 0.06; f.fillStyle = t.square; f.fillRect(-9, -14, 18, 28);
  f.globalAlpha = 1; f.restore();
  f.fillStyle = t.pitch; f.fillRect(-PITCH_HALF_WIDTH, -11, PITCH_HALF_WIDTH * 2, 22);
  f.fillStyle = t.wear; f.globalAlpha = 0.25; f.fillRect(-0.6, -8.5, 1.2, 17);
  f.globalAlpha = 0.5;
  [-12.5, 12.5].forEach((z) => { f.beginPath(); f.ellipse(0, z, 2.4, 3.4, 0, 0, Math.PI * 2); f.fill(); });
  f.globalAlpha = 0.9; f.fillStyle = t.line;
  [-HALF_PITCH, HALF_PITCH].forEach((z) => f.fillRect(-1.32, z - 0.05, 2.64, 0.1));
  [-(HALF_PITCH - CREASE), HALF_PITCH - CREASE].forEach((z) => f.fillRect(-PITCH_HALF_WIDTH, z - 0.05, PITCH_HALF_WIDTH * 2, 0.1));
  f.globalAlpha = 0.85; f.strokeStyle = t.line; f.lineWidth = 0.35;
  f.beginPath(); f.ellipse(0, 0, dims.square, dims.straight, 0, 0, Math.PI * 2); f.stroke();
  f.globalAlpha = 0.55;
  for (let i = 0; i < 90; i++) { const at = (i / 90) * Math.PI * 2; f.beginPath(); f.arc(Math.cos(at) * INNER_RING, Math.sin(at) * INNER_RING, 0.28, 0, Math.PI * 2); f.fill(); }
  f.globalAlpha = 1;
  return { tex, half };
}

function quad(g, pts) {
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) g.lineTo(pts[i][0], pts[i][1]);
  g.closePath();
}

/* Everything that stands still for one view: the town, the stands, the crowd and the field. Sorted by depth for
   this turn of the ground, so a building never shows through the one in front of it. */
function paintStill(g, v, dpr, t, world, ambience) {
  const { dims, town, crowd, field } = world, a = dims.square + GRASS_BEYOND_ROPE, b = dims.straight + GRASS_BEYOND_ROPE;
  onScreen(g, dpr);
  g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  g.fillStyle = t.void; g.fillRect(0, 0, v.width, v.height);

  /* the town's ground, its roads and the concourse */
  onGround(g, v, dpr, 0);
  g.fillStyle = t.town; g.fillRect(-600, -600, 1200, 1200);
  g.strokeStyle = t.road; g.lineWidth = 10;
  [0, Math.PI / 2].forEach((at) => { g.beginPath(); g.moveTo(Math.cos(at) * -420, Math.sin(at) * -420); g.lineTo(Math.cos(at) * 420, Math.sin(at) * 420); g.stroke(); });
  g.lineWidth = 11; g.beginPath(); g.ellipse(0, 0, a + town.ringRoad - dims.square, b + town.ringRoad - dims.straight, 0, 0, Math.PI * 2); g.stroke();
  g.fillStyle = t.concourse; g.beginPath(); g.ellipse(0, 0, a + STAND_DEPTH + 6, b + STAND_DEPTH + 6, 0, 0, Math.PI * 2); g.fill();

  /* shadows by day: the sun is the picture's own, low in the evening */
  if (ambience.light !== "night") {
    const reach = ambience.light === "evening" ? 1.6 : 0.7;
    g.fillStyle = t.shadow; g.globalAlpha = 0.34;
    town.buildings.forEach((bd) => g.fillRect(bd.x - bd.w / 2, bd.z - bd.d / 2, bd.w + bd.h * reach * 0.6, bd.d + bd.h * reach * 0.4));
    g.globalAlpha = 1;
  }

  onScreen(g, dpr);
  town.cars.forEach((c) => { const p = project(v, c.x, 0, c.z); g.fillStyle = t["car" + c.kind]; g.fillRect(p[0] - 2, p[1] - 1.5, 4, 3); });

  /* buildings and trees, the farthest first */
  const things = town.buildings.map((o) => ({ o, tree: false, depth: project(v, o.x, 0, o.z)[1] }))
    .concat(town.trees.map((o) => ({ o, tree: true, depth: project(v, o.x, 0, o.z)[1] })))
    .sort((m, n) => m.depth - n.depth);
  things.forEach((th) => {
    if (th.tree) {
      const tr = th.o, p = project(v, tr.x, 7, tr.z), r = tr.r * v.s * (1 + 7 * SWELL);
      g.fillStyle = t["tree" + tr.kind]; g.beginPath(); g.arc(p[0], p[1], r, 0, Math.PI * 2); g.fill();
      return;
    }
    const bd = th.o, x0 = bd.x - bd.w / 2, x1 = bd.x + bd.w / 2, z0 = bd.z - bd.d / 2, z1 = bd.z + bd.d / 2;
    const corners = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
    const base = corners.map((c) => project(v, c[0], 0, c[1])), top = corners.map((c) => project(v, c[0], bd.h, c[1]));
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(g, [base[i], base[j], top[j], top[i]]); g.fillStyle = i % 2 ? t.wallA : t.wallB; g.fill(); }
    quad(g, top); g.fillStyle = t["roof" + bd.roof]; g.fill();
  });

  /* the stands: rows rising away from the grass, drawn from the back row forward */
  for (let back = STAND_DEPTH; back >= 1; back -= STAND_STEP) {
    onGround(g, v, dpr, Math.max(0, back * STAND_RISE));
    g.beginPath(); g.ellipse(0, 0, a + back, b + back, 0, 0, Math.PI * 2);
    g.fillStyle = back > STAND_DEPTH - 4 ? t.standTop : Math.round(back / STAND_STEP) % 2 ? t.standA : t.standB;
    g.fill();
  }

  onScreen(g, dpr);
  g.globalAlpha = 0.75;
  crowd.forEach((m) => { const p = project(v, m.x, m.y, m.z); g.fillStyle = t["crowd" + m.shade]; g.fillRect(p[0] - 1, p[1] - 1.2, 2.2, 2.4); });
  g.globalAlpha = 1;

  if (field) { onGround(g, v, dpr, 0); g.drawImage(field.tex, -field.half, -field.half, field.half * 2, field.half * 2); }

  /* the floodlights' pools on the grass */
  if (ambience.lights) {
    onGround(g, v, dpr, 0);
    g.save(); g.beginPath(); g.ellipse(0, 0, a, b, 0, 0, Math.PI * 2); g.clip();
    g.globalCompositeOperation = "lighter";
    towersOf(dims).forEach((tw) => {
      const cx = tw.x * 0.42, cz = tw.z * 0.42, pool = g.createRadialGradient(cx, cz, 0, cx, cz, 70);
      pool.addColorStop(0, t.lamp); pool.addColorStop(1, "transparent");
      g.globalAlpha = 0.16; g.fillStyle = pool; g.fillRect(cx - 70, cz - 70, 140, 140);
    });
    g.restore(); g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }
  onScreen(g, dpr);
}

function towersOf(dims) {
  const a = dims.square + GRASS_BEYOND_ROPE + TOWER_OUT, b = dims.straight + GRASS_BEYOND_ROPE + TOWER_OUT;
  return [45, 135, 225, 315].map((d) => { const at = (d * Math.PI) / 180; return { x: Math.cos(at) * a, z: Math.sin(at) * b }; });
}

/* ---- drawing: the people and the ball ------------------------------------------------------------------------ */

function person(g, v, t, m) {
  const feet = project(v, m.x, 0, m.z), mid = project(v, m.x, PERSON_BODY, m.z), head = project(v, m.x, PERSON_HEAD, m.z);
  /* a short shadow, so the figure stands on the grass and does not float */
  const tip = project(v, m.x + 1.6, 0, m.z + 0.9);
  g.strokeStyle = t.shadow; g.globalAlpha = 0.4; g.lineWidth = 3.2; g.lineCap = "round";
  g.beginPath(); g.moveTo(feet[0], feet[1]); g.lineTo(tip[0], tip[1]); g.stroke(); g.globalAlpha = 1;
  if (m.ring) {
    /* a batter stands on a ring: the striker's solid and in the accent, his partner's hollow and plain (R4) */
    g.lineWidth = m.ring === "striker" ? 2.2 : 1.4; g.strokeStyle = m.ring === "striker" ? t.accent : t.text;
    g.setLineDash(m.out ? [3, 3] : []);
    g.beginPath(); g.ellipse(feet[0], feet[1], 7, 7 * TILT, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
    if (m.ring === "striker") { g.globalAlpha = 0.22; g.fillStyle = t.accent; g.fill(); g.globalAlpha = 1; }
  }
  if (m.mark) {
    /* a ring pulsed once round a man the ball has reached: the catcher, or the fielder who dropped it */
    g.lineWidth = 2; g.strokeStyle = m.mark === "drop" ? t.warning : t.negative;
    g.beginPath(); g.ellipse(feet[0], feet[1], 10, 10 * TILT, 0, 0, Math.PI * 2); g.stroke();
  }
  if (m.chosen) {
    g.lineWidth = 1.6; g.strokeStyle = t.text; g.setLineDash([2, 2]);
    g.beginPath(); g.ellipse(feet[0], feet[1], 9.5, 9.5 * TILT, 0, 0, Math.PI * 2); g.stroke(); g.setLineDash([]);
  }
  g.globalAlpha = m.out ? 0.55 : 1;
  g.strokeStyle = m.shirt; g.lineWidth = 4.6; g.lineCap = "round";
  if (m.out) g.setLineDash([2, 4]);
  g.beginPath(); g.moveTo(feet[0], feet[1]); g.lineTo(mid[0], mid[1]); g.stroke(); g.setLineDash([]);
  g.beginPath(); g.arc(head[0], head[1], 2.6, 0, Math.PI * 2); g.fillStyle = m.cap; g.fill();
  if (m.keeper) { g.lineWidth = 1.2; g.strokeStyle = t.shirt; g.beginPath(); g.arc(head[0], head[1], 4.2, 0, Math.PI * 2); g.stroke(); }
  g.globalAlpha = 1;
  return feet;
}

function stumps(g, v, t, z, broken) {
  STUMPS.forEach((sx, i) => {
    const lean = broken ? (i - 1) * 0.5 : 0, top = project(v, sx + lean, broken ? STUMP_HEIGHT * 0.55 : STUMP_HEIGHT, z + (broken ? (z > 0 ? 0.5 : -0.5) : 0)), base = project(v, sx, 0, z);
    g.strokeStyle = broken ? t.negative : t.stump; g.lineWidth = 1.6; g.lineCap = "round";
    g.beginPath(); g.moveTo(base[0], base[1]); g.lineTo(top[0], top[1]); g.stroke();
  });
}

function ballAt(g, v, t, colour, at) {
  const ground = project(v, at.x, 0, at.z), p = project(v, at.x, at.y, at.z), r = 2.4 * (1 + at.y * 0.035);
  g.fillStyle = t.shadow; g.globalAlpha = Math.max(0.12, 0.5 - at.y * 0.012);
  g.beginPath(); g.ellipse(ground[0], ground[1], Math.max(1.5, 2.6 - at.y * 0.02), 1.4, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1;
  /* a light edge first, so the ball reads on the grass whatever its own colour (R4) */
  g.fillStyle = t.ballEdge; g.beginPath(); g.arc(p[0], p[1], r + 1.2, 0, Math.PI * 2); g.fill();
  g.fillStyle = colour; g.beginPath(); g.arc(p[0], p[1], r, 0, Math.PI * 2); g.fill();
}

function pathLine(g, v, points, from, to) {
  g.beginPath();
  for (let i = from; i <= to; i++) { const p = project(v, points[i].x, points[i].y, points[i].z); if (i === from) g.moveTo(p[0], p[1]); else g.lineTo(p[0], p[1]); }
  g.stroke();
}

/* Where along the path a named point is ("pitch", "bat"); -1 when the ball never got there. */
function markAt(path, name) {
  for (let i = 0; i < path.length; i++) if (path[i].at === name) return i;
  return -1;
}

/* The words a screen reader is given for a person: his position and his name, as the screen supplied them. */
function sayPerson(m) { return [m.label, m.name].filter(Boolean).join(", "); }

/* ---- the component --------------------------------------------------------------------------------------------- */

const NO_AMBIENCE = { light: "day", lights: false, rain: false, covers: false, playersOff: false };

export function AerialGround({
  dimensions = { square: 64, straight: 71 }, field = [], crease = [], frame = null, path = [], outcome = null, end = 0,
  teams = {}, ball = "red", ambience = NO_AMBIENCE, still = false, paused = false,
  rotation = 20, home = 20, onRotate, selected = null, onPick, onSkip, onUnavailable, fallback = null,
  label = "The ground from above", describe = "", style, ...rest
}) {
  const h = React.createElement;
  const id = "cm-aerial-" + React.useId().replace(/[^A-Za-z0-9_-]/g, "");
  const boxRef = React.useRef(null), canvasRef = React.useRef(null);
  const [size, setSize] = React.useState({ width: 0, height: 0 });
  const [theme, setTheme] = React.useState(0);
  const [unavailable, setUnavailable] = React.useState(false);
  const [hover, setHover] = React.useState(null);     /* { x, y, text } the person the pointer rests on */
  const [ringAt, setRingAt] = React.useState(-1);     /* the keyboard ring's place among the people */
  const [said, setSaid] = React.useState("");

  /* What the frame loop reads, kept current without restarting it. */
  const live = React.useRef({});
  const shown = React.useRef({ rotation, glide: null, wave: null, hits: [], cache: null, cacheKey: "" });
  const told = React.useRef(false);

  const dims = { square: Math.max(30, dimensions.square || 64), straight: Math.max(30, dimensions.straight || 71) };
  const dimKey = dims.square + "x" + dims.straight;

  /* the world that does not move: laid out once for a ground of this size */
  const world = React.useMemo(() => {
    const clear = Math.max(dims.square, dims.straight) + GRASS_BEYOND_ROPE + STAND_DEPTH;
    return { dims, town: layTown(clear), crowd: layCrowd(dims.square + GRASS_BEYOND_ROPE, dims.straight + GRASS_BEYOND_ROPE), field: null };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dimKey]);

  /* the box's size, so the canvas is as sharp as the window it fills */
  React.useLayoutEffect(() => {
    const box = boxRef.current;
    if (!box) return undefined;
    const measure = () => setSize((was) => {
      const width = Math.round(box.clientWidth), height = Math.round(box.clientHeight);
      return was.width === width && was.height === height ? was : { width, height };
    });
    measure();
    if (typeof ResizeObserver === "undefined") return undefined;
    const watch = new ResizeObserver(measure);
    watch.observe(box);
    return () => watch.disconnect();
  }, []);

  /* no canvas: found out as the part mounts, not at the first draw, so a box that has no size yet (or never gets
     one) still falls back and says so */
  React.useEffect(() => {
    const canvas = canvasRef.current;
    let context = null;
    try { context = canvas && canvas.getContext ? canvas.getContext("2d") : null; } catch (err) { context = null; }
    if (!context && !told.current) { told.current = true; setUnavailable(true); if (onUnavailable) onUnavailable(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* the theme: the canvas reads its tokens again when the root's theme changes */
  React.useEffect(() => {
    if (typeof MutationObserver === "undefined") return undefined;
    const watch = new MutationObserver(() => setTheme((n) => n + 1));
    watch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "class", "style"] });
    return () => watch.disconnect();
  }, []);

  /* everyone on the field, in one list: what is drawn, what the pointer finds and what the keyboard ring visits */
  const people = React.useMemo(() => {
    if (ambience.playersOff) return [];
    const list = field.map((m) => ({ id: m.id, x: m.x, z: m.z, role: m.role || "fielder", label: m.label || "", name: m.name || "", side: "fielding" }));
    crease.forEach((m) => list.push({ id: m.id, x: m.x, z: m.z, role: m.striker ? "striker" : "non-striker", label: m.striker ? "On strike" : "Non-striker", name: m.name || "", out: !!m.out, side: "batting" }));
    return list;
  }, [field, crease, ambience.playersOff]);

  live.current = { frame, path, outcome, end, teams, ball, ambience, still, paused, rotation, selected, people, ringAt, world, theme };

  /* ---- drawing ---- */

  const draw = React.useCallback(() => {
    const canvas = canvasRef.current, box = boxRef.current, now = live.current, sh = shown.current;
    if (!canvas || !box || size.width === 0 || size.height === 0) return;
    const g = canvas.getContext && canvas.getContext("2d");
    if (!g) {
      if (!told.current) { told.current = true; setUnavailable(true); if (onUnavailable) onUnavailable(); }
      return;
    }
    const dpr = Math.min(2, (typeof window !== "undefined" && window.devicePixelRatio) || 1);
    if (canvas.width !== Math.round(size.width * dpr) || canvas.height !== Math.round(size.height * dpr)) { canvas.width = Math.round(size.width * dpr); canvas.height = Math.round(size.height * dpr); sh.cacheKey = ""; }

    if (!sh.tokens || sh.tokensFor !== now.theme) { sh.tokens = readTokens(box); sh.tokensFor = now.theme; sh.cacheKey = ""; now.world.field = null; }
    const t = sh.tokens, w = now.world, amb = now.ambience || NO_AMBIENCE;
    if (!w.field) w.field = paintField(canvas.ownerDocument, t, w.dims);

    const v = viewOf(size.width, size.height, sh.rotation);

    /* the still layer is painted once for a view and kept: only the people and the ball are drawn each frame */
    const key = [size.width, size.height, dpr, sh.rotation.toFixed(3), amb.light, amb.lights, now.theme, dimKey].join("|");
    if (sh.cacheKey !== key) {
      const doc = canvas.ownerDocument, keep = sh.cache || doc.createElement("canvas");
      keep.width = canvas.width; keep.height = canvas.height;
      const kg = keep.getContext("2d");
      if (kg) { paintStill(kg, v, dpr, t, w, amb); sh.cache = keep; sh.cacheKey = key; }
    }
    onScreen(g, 1);
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
    if (sh.cache) g.drawImage(sh.cache, 0, 0); else paintStill(g, v, dpr, t, w, amb);
    onScreen(g, dpr);

    const fr = now.frame, whole = now.path || [], out = now.outcome || {}, bowlingZ = now.end === 1 ? -HALF_PITCH : HALF_PITCH, strikerZ = -bowlingZ;
    const atEnd = !!fr && (fr.phase === "Done" || fr.done === true || now.still);
    const fielding = teamColour(box, now.teams && now.teams.fielding, t.info), batting = teamColour(box, now.teams && now.teams.batting, t.accent);
    const ballColour = now.ball === "white" ? t.ballWhite : t.ballRed;

    /* rain: a wet outfield and the covers on the pitch */
    if (amb.rain || amb.covers) {
      onGround(g, v, dpr, 0);
      if (amb.rain) { g.fillStyle = t.night; g.globalAlpha = 0.3; g.beginPath(); g.ellipse(0, 0, w.dims.square + GRASS_BEYOND_ROPE, w.dims.straight + GRASS_BEYOND_ROPE, 0, 0, Math.PI * 2); g.fill(); g.globalAlpha = 1; }
      if (amb.covers) { g.fillStyle = t.cover; g.globalAlpha = 0.92; g.fillRect(-2.2, -12, 4.4, 24); g.globalAlpha = 1; }
      onScreen(g, dpr);
    }

    /* the still form's lines, and the live trail: under the people */
    const pitchAt = markAt(whole, "pitch"), batAt = markAt(whole, "bat"), last = whole.length - 1;
    const strokeColour = out.wicket ? t.negative : out.boundary ? t.accent : t.run;
    if (now.still && fr && last > 0) {
      const toBat = batAt >= 0 ? batAt : last;
      g.lineCap = "round"; g.lineJoin = "round"; g.lineWidth = 2; g.strokeStyle = t.text; g.globalAlpha = 0.85;
      pathLine(g, v, whole, 0, toBat);
      if (batAt >= 0 && batAt < last) { g.strokeStyle = strokeColour; g.globalAlpha = 1; g.lineWidth = 2.4; pathLine(g, v, whole, batAt, last); }
      g.globalAlpha = 1;
      if (pitchAt >= 0) { const p = project(v, whole[pitchAt].x, 0, whole[pitchAt].z); g.strokeStyle = t.warning; g.lineWidth = 1.6; g.beginPath(); g.ellipse(p[0], p[1], 5, 5 * TILT, 0, 0, Math.PI * 2); g.stroke(); }
      const stop = project(v, whole[last].x, whole[last].y, whole[last].z);
      g.fillStyle = strokeColour; g.beginPath(); g.arc(stop[0], stop[1], 3.4, 0, Math.PI * 2); g.fill();
      if (out.boundary) { const rope = project(v, whole[last].x, 0, whole[last].z); g.strokeStyle = t.accent; g.lineWidth = 3; g.beginPath(); g.ellipse(rope[0], rope[1], 9, 9 * TILT, 0, 0, Math.PI * 2); g.stroke(); }
    } else if (fr && fr.phase !== "RunUp" && fr.trail > 1 && last > 0) {
      const upTo = Math.min(last, fr.trail - 1);
      g.lineCap = "round"; g.lineJoin = "round"; g.strokeStyle = t.ballEdge; g.globalAlpha = 0.45; g.lineWidth = 1.8;
      pathLine(g, v, whole, 0, upTo);
      const now3 = project(v, fr.ball.x, fr.ball.y, fr.ball.z), from = project(v, whole[upTo].x, whole[upTo].y, whole[upTo].z);
      g.beginPath(); g.moveTo(from[0], from[1]); g.lineTo(now3[0], now3[1]); g.stroke(); g.globalAlpha = 1;
      if (fr.pitched && pitchAt >= 0) { const p = project(v, whole[pitchAt].x, 0, whole[pitchAt].z); g.strokeStyle = t.dust; g.globalAlpha = 0.8; g.lineWidth = 1.4; g.beginPath(); g.ellipse(p[0], p[1], 4, 4 * TILT, 0, 0, Math.PI * 2); g.stroke(); g.globalAlpha = 1; }
      if (out.boundary && atEnd) { const rope = project(v, whole[last].x, 0, whole[last].z); g.strokeStyle = t.accent; g.lineWidth = 3; g.beginPath(); g.ellipse(rope[0], rope[1], 9, 9 * TILT, 0, 0, Math.PI * 2); g.stroke(); }
    }

    /* the stumps: broken at the striker's end once the ball has hit them */
    const strikerOut = !!fr && (fr.batters || []).some((m) => m.striker && m.out);
    stumps(g, v, t, strikerZ, !!out.stumps && (strikerOut || atEnd) && !!fr);
    stumps(g, v, t, bowlingZ, false);

    /* the people: the field (gliding to a new field), the bowler, the batters, the umpires */
    const cast = [], gl = sh.glide, share = gl ? Math.min(1, (performance.now() - gl.since) / gl.length) : 1, ease = share * share * (3 - 2 * share);
    if (!amb.playersOff) {
      now.people.forEach((m, i) => {
        if (m.side !== "fielding") return;
        let x = m.x, z = m.z;
        const was = gl && gl.from[m.id];
        if (was && share < 1) { x = was.x + (m.x - was.x) * ease; z = was.z + (m.z - was.z) * ease; }
        if (fr && m.role === "bowler" && fr.bowler) { x = fr.bowler.x; z = fr.bowler.z; }
        if (fr && fr.fielder && fr.fielder.id === m.id) { x = fr.fielder.x; z = fr.fielder.z; }
        const reached = atEnd && fr && fr.fielder && fr.fielder.id === m.id && (out.caught || out.dropped);
        cast.push({ i, x, z, home: m, shirt: t.shirt, cap: fielding, keeper: m.role === "keeper", mark: reached ? (out.dropped ? "drop" : "catch") : out.caughtBy === m.id && atEnd ? "catch" : null, chosen: now.selected === m.id || now.ringAt === i });
      });
      const running = fr && fr.batters && fr.batters.length ? fr.batters : null;
      now.people.forEach((m, i) => {
        if (m.side !== "batting") return;
        const live2 = running ? running.find((b) => !!b.striker === (m.role === "striker")) : null;
        cast.push({ i, x: live2 ? live2.x : m.x, z: live2 ? live2.z : m.z, home: m, shirt: t.shirt, cap: batting, ring: m.role === "striker" ? "striker" : "partner", out: live2 ? !!live2.out : !!m.out, chosen: now.selected === m.id || now.ringAt === i });
      });
      /* the umpires: fixed by the bowling end, turned with it */
      cast.push({ i: -1, x: 0, z: bowlingZ + (bowlingZ > 0 ? 2.1 : -2.1), shirt: t.shirt, cap: t.umpire });
      cast.push({ i: -1, x: bowlingZ > 0 ? -24 : 24, z: strikerZ + (strikerZ > 0 ? -CREASE : CREASE), shirt: t.shirt, cap: t.umpire });
    }
    const hits = [];
    cast.map((m) => Object.assign(m, { depth: project(v, m.x, 0, m.z)[1] })).sort((m, n) => m.depth - n.depth).forEach((m) => {
      const feet = person(g, v, t, m);
      if (m.i >= 0) hits.push({ i: m.i, x: feet[0], y: feet[1] - 6 });
      /* the still form: a short line from where the chasing fielder started to where he reached */
      if (now.still && fr && fr.fielder && m.home && fr.fielder.id === m.home.id) {
        const from = project(v, m.home.x, 0, m.home.z);
        g.strokeStyle = t.text; g.globalAlpha = 0.6; g.lineWidth = 1.2; g.setLineDash([3, 3]);
        g.beginPath(); g.moveTo(from[0], from[1]); g.lineTo(feet[0], feet[1]); g.stroke(); g.setLineDash([]); g.globalAlpha = 1;
      }
    });
    sh.hits = hits;

    /* the ball, over everyone */
    if (fr && fr.ball && fr.phase !== "RunUp" && !amb.playersOff && !(now.still && last > 0)) ballAt(g, v, t, ballColour, fr.ball);
    if (now.still && fr && fr.ball && last <= 0) ballAt(g, v, t, ballColour, fr.ball);

    /* the crowd's wave after a four or six: the seats nearest the ball rise, and the rise runs round the ground */
    const wave = sh.wave;
    if (wave) {
      const age = (performance.now() - wave.since) / 1000, head = wave.at + age * (wave.big ? 2.6 : 1.6), width = wave.big ? 0.5 : 0.3, fade = Math.min(1, (2.6 - age) * 1.5);
      if (age < 2.6 && fade > 0) {
        w.crowd.forEach((m) => {
          const d = Math.abs((((m.at - head) % (Math.PI * 2)) + Math.PI * 3) % (Math.PI * 2) - Math.PI);
          if (d >= width) return;
          const k = 1 - d / width, p = project(v, m.x, m.y, m.z);
          g.globalAlpha = k * fade; g.fillStyle = t["crowd" + m.shade]; g.fillRect(p[0] - 1.3, p[1] - 1.5 - k * 3.2, 2.8, 3);
        });
        g.globalAlpha = 1;
      } else sh.wave = null;
    }

    /* the floodlight towers, in front of what they stand in front of */
    towersOf(w.dims).forEach((tw) => {
      const base = project(v, tw.x, 0, tw.z), top = project(v, tw.x, TOWER_HEIGHT, tw.z);
      g.strokeStyle = t.tower; g.lineWidth = 3; g.beginPath(); g.moveTo(base[0], base[1]); g.lineTo(top[0], top[1]); g.stroke();
      g.fillStyle = amb.lights ? t.lamp : t.tower; g.fillRect(top[0] - 12, top[1] - 6, 24, 12);
    });

    /* the light of the day, over everything: warm in the evening, blue at night, grey when wet */
    if (amb.light === "evening") { g.globalCompositeOperation = "soft-light"; g.fillStyle = t.evening; g.globalAlpha = 0.4; g.fillRect(0, 0, size.width, size.height); }
    if (amb.light === "night") { g.globalCompositeOperation = "multiply"; g.fillStyle = t.night; g.globalAlpha = amb.lights ? 0.42 : 0.72; g.fillRect(0, 0, size.width, size.height); }
    if (amb.rain) {
      g.globalCompositeOperation = "multiply"; g.fillStyle = t.rain; g.globalAlpha = 0.35; g.fillRect(0, 0, size.width, size.height);
      /* rain streaks, from the fixed seed: still under `still` and `paused`, falling otherwise */
      g.globalCompositeOperation = "source-over"; g.strokeStyle = t.rain; g.globalAlpha = 0.5; g.lineWidth = 1;
      const fall = now.still || now.paused ? 0 : (performance.now() / 1000) * 900, drops = lcg(424242);
      g.beginPath();
      for (let i = 0; i < 260; i++) { const x = drops() * size.width, y = (drops() * size.height + fall * (0.8 + drops() * 0.5)) % size.height; g.moveTo(x, y); g.lineTo(x - 4, y + 18); }
      g.stroke();
    }
    g.globalAlpha = 1; g.globalCompositeOperation = "source-over";
  }, [size.width, size.height, dimKey, onUnavailable]);

  /* ---- what moves by itself: a turn easing home, the field gliding to its new places, the crowd's wave ---- */

  const loop = React.useRef(0);
  const run = React.useCallback(() => {
    if (loop.current) return;
    const step = () => {
      loop.current = 0;
      const now = live.current, sh = shown.current;
      const moving = !now.still && !now.paused;
      const gap = now.rotation - sh.rotation;
      if (Math.abs(gap) > 0.05 && moving) sh.rotation += gap * 0.18; else sh.rotation = now.rotation;
      if (sh.glide && (performance.now() - sh.glide.since >= sh.glide.length || !moving)) sh.glide = null;
      if (sh.wave && !moving) sh.wave = null;
      draw();
      const raining = now.ambience && now.ambience.rain && moving;
      if (Math.abs(now.rotation - sh.rotation) > 0.05 || sh.glide || sh.wave || raining) loop.current = requestAnimationFrame(step);
    };
    loop.current = requestAnimationFrame(step);
  }, [draw]);

  React.useEffect(() => () => { if (loop.current) cancelAnimationFrame(loop.current); loop.current = 0; }, []);

  /* the field changed (a new over, a change of ends): each man glides from his old place to his new one */
  const fieldWas = React.useRef({});
  React.useEffect(() => {
    const sh = shown.current, was = fieldWas.current, next = {};
    let moved = false;
    field.forEach((m) => { next[m.id] = { x: m.x, z: m.z }; if (was[m.id] && (Math.abs(was[m.id].x - m.x) > 0.5 || Math.abs(was[m.id].z - m.z) > 0.5)) moved = true; });
    fieldWas.current = next;
    if (moved && !still && !paused && sh.tokens) sh.glide = { from: was, since: performance.now(), length: Math.max(200, sh.tokens.move * 4) };
  }, [field, still, paused]);

  /* a four or six has reached the rope: the crowd's wave starts where the ball went */
  const waved = React.useRef(null);
  React.useEffect(() => {
    const done = frame && (frame.phase === "Done" || frame.done === true), lastPoint = path.length ? path[path.length - 1] : null;
    if (!done || !outcome || !outcome.boundary || !lastPoint || still || paused) { if (!done) waved.current = null; return; }
    if (waved.current === path) return;
    waved.current = path;
    shown.current.wave = { at: Math.atan2(lastPoint.z, lastPoint.x), since: performance.now(), big: outcome.boundary === 6 };
  }, [frame, path, outcome, still, paused]);

  /* draw whenever anything it reads has changed; the loop takes over while something is moving by itself */
  React.useEffect(() => {
    const sh = shown.current, moving = !still && !paused;
    if (!moving) sh.rotation = rotation;
    if (moving && (Math.abs(rotation - sh.rotation) > 0.05 || sh.glide || sh.wave || (ambience && ambience.rain))) run(); else draw();
  });

  /* ---- the pointer: a sideways drag turns the ground; resting on a person names him ---- */

  const drag = React.useRef(null), resting = React.useRef(0);
  const nearest = (clientX, clientY) => {
    const box = boxRef.current;
    if (!box) return null;
    const r = box.getBoundingClientRect(), x = clientX - r.left, y = clientY - r.top;
    let best = null, bestD = GRIP;
    shown.current.hits.forEach((p) => { const d = Math.hypot(p.x - x, p.y - y); if (d < bestD) { bestD = d; best = p; } });
    return best;
  };
  const onPointerDown = (e) => {
    if (e.button != null && e.button !== 0) return;
    drag.current = { x: e.clientX, from: rotation, moved: false };
    if (e.currentTarget.setPointerCapture && e.pointerId != null) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* a pointer that has already gone */ } }
  };
  const onPointerMove = (e) => {
    const d = drag.current;
    if (d) {
      const by = (e.clientX - d.x) * 0.46;
      if (Math.abs(by) > 1) { d.moved = true; setHover(null); if (onRotate) onRotate(Math.round((d.from + by) * 10) / 10); }
      return;
    }
    clearTimeout(resting.current);
    const x = e.clientX, y = e.clientY, wait = (shown.current.tokens && shown.current.tokens.hover) || 300;
    setHover(null);
    resting.current = setTimeout(() => {
      const hit = nearest(x, y), m = hit && live.current.people[hit.i];
      if (m && sayPerson(m)) setHover({ x: hit.x, y: hit.y, text: [m.label, m.name].filter(Boolean).join(", ") });
    }, wait);
  };
  const onPointerUp = (e) => {
    const d = drag.current;
    drag.current = null;
    if (d && !d.moved && onPick) { const hit = nearest(e.clientX, e.clientY), m = hit && live.current.people[hit.i]; if (m) onPick(m.id); }
  };
  const onPointerLeave = () => { clearTimeout(resting.current); setHover(null); };
  React.useEffect(() => () => clearTimeout(resting.current), []);

  /* ---- the keyboard: one tab stop ---- */

  const onKeyDown = (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const count = people.length;
    const ring = (to) => {
      setRingAt(to);
      const m = people[to];
      setSaid(m ? sayPerson(m) : "");
    };
    switch (e.key) {
      case "ArrowLeft": e.preventDefault(); if (onRotate) onRotate(rotation - TURN_KEY); break;
      case "ArrowRight": e.preventDefault(); if (onRotate) onRotate(rotation + TURN_KEY); break;
      case "Home": e.preventDefault(); if (onRotate) onRotate(home); break;
      case "ArrowDown": if (count) { e.preventDefault(); ring(ringAt < 0 ? 0 : (ringAt + 1) % count); } break;
      case "ArrowUp": if (count) { e.preventDefault(); ring(ringAt < 0 ? count - 1 : (ringAt - 1 + count) % count); } break;
      case "Escape": if (ringAt >= 0) { e.preventDefault(); e.stopPropagation(); setRingAt(-1); setSaid(""); } break;
      case "Enter":
        if (ringAt >= 0 && onPick && people[ringAt]) { e.preventDefault(); onPick(people[ringAt].id); }
        else if (frame && !(frame.phase === "Done" || frame.done === true) && onSkip) { e.preventDefault(); onSkip(); }
        break;
      default: break;
    }
  };

  if (unavailable) return h("div", { ...rest, className: "cm-aerial none", style }, fallback);

  const ringed = ringAt >= 0 && shown.current.hits.find((p) => p.i === ringAt);
  const tip = hover || (ringed && people[ringAt] ? { x: ringed.x, y: ringed.y, text: [people[ringAt].label, people[ringAt].name].filter(Boolean).join(", ") } : null);

  return h("div", {
    ...rest, ref: boxRef, className: "cm-aerial" + (drag.current ? " turning" : ""), style,
    role: "group", "aria-label": label, "aria-describedby": describe ? id + "-d" : undefined, tabIndex: 0,
    onKeyDown, onPointerDown, onPointerMove, onPointerUp, onPointerLeave, onPointerCancel: () => { drag.current = null; },
    onBlur: () => { setRingAt(-1); setSaid(""); },
  },
    h("canvas", { ref: canvasRef, className: "cv", role: "img", "aria-label": label }),
    describe ? h("span", { id: id + "-d", className: "cm-sr" }, describe) : null,
    h("span", { className: "cm-sr", role: "status", "aria-live": "polite" }, said),
    tip ? h("span", { className: "tip", "aria-hidden": "true", style: { transform: "translate(" + Math.round(tip.x) + "px," + Math.round(tip.y) + "px)" } }, tip.text) : null);
}

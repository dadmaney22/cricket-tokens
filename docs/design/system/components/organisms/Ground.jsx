import React from "react";

/* THE GROUND — the field set, and where the shots went.

   This is the one surface a neighbouring product could not truthfully copy: it is
   drawn from the same event stream the engine resolves the cricket with, rather than
   from an approximation of it. Placings are checked against FieldingRestrictions
   before they are offered — an illegal field is refused whoever proposed it, the
   manager included.

   The keeper's end is at the top and the bowler's at the foot (the user's decision of
   2026-10-30, DP-95, as boards 11 to 11b and the live rail draw every field): the view
   a captain has setting a field, so a right-hander's off side is on the left. A
   left-hander's field is mirrored by the game before it is drawn; the drawing only
   turns the engine's frame, it never mirrors it.

   Fielders are { x, y, label } in 0–1 across the ground, keeper's end up, and the
   labels are cricket's own: 1sl, gly, cov, mid-off. The keeper (`keeper`) is the
   accent dot, every other man the text colour, as the boards draw them. Shots are
   { angle, runs } and draw as spokes from the striker's stumps at the top of the pitch:
   angle 0 is straight back past the bowler, 90 square on the off side (the left) — a
   wagon wheel from BallEvent, not a plausible-looking scatter. `sides` writes "Off side"
   and "Leg side" at the ground's foot, each on its own side (`leftHanded` swaps them).

   SECTORS (K1): `sectors` shades the ground in wedges that radiate from the striker's stumps, where the
   spokes start, and ends each on the rope, so a stroke lands on the edge of its own wedge. A sector is
   { from, to, label, value, weight, peak }: `from` and `to` are in the shots' own angle (0 straight back
   past the bowler, 90 square on the off side; an equal split of the circle when they are left out), `weight`
   0 to 1 is the sector's runs against the busiest's (0 draws no wedge), `value` the figure printed with
   its name beyond the rope, and `peak` lights that figure in the accent. The wedge's tint is the design's
   ramp, 3% for any scoring up to a fifth for the busiest, faint enough that the spokes drawn over it still
   read; the edges are the divider's. Every figure arrives counted: the part adds no run. A ground with
   sectors makes room for their words, so it is drawn a little smaller in the same box. Left-handed
   sectors are given already turned, as the fielders are.

   DRAGGING (K1): given `onMove(index, { x, y })` the field can be rearranged, as the app's field editor does.
   A press within `grip` pixels of a fielder (10, the app's) picks him up, the nearest of those in reach;
   dragging shows a ring at the pointer and the man at the drop; letting go calls `onMove` once with where, in
   the fielders' own 0 to 1 frame and kept inside the box. The part decides nothing about the field: the game
   snaps the drop to its nearest named position and refuses an illegal one (FieldingRestrictions), and sends
   the new fielders back. A fielder with `fixed` is never picked up. Escape or losing the pointer puts him back
   and calls nothing.

   DRAGGING IS NEVER THE ONLY WAY, so every fielder is also reachable by keyboard, as the positions table
   beside the app's ground is: the men are one tab stop (the Keyboard roving of atoms/Button.jsx), Left, Up,
   Right and Down move along them, Home and End go to the first and last. Enter or Space picks the focused man
   up (aria-pressed); the arrows then move him by `step` of the ground (0.02; Shift takes five at a time),
   Enter or Space puts him down (the same `onMove`), Escape or leaving the group puts him back. What was said is
   announced politely, with the `describe(index, { x, y })` sentence appended when the screen has one ("nearest
   position: gully"). With `onMove` the figure is a group (a role of img may not hold controls), and without
   it nothing here is drawn or focusable.

   THE REPLAY FRAME (K1): `frame` is one instant of a delivery drawn over the ground, the app's DeliveryFrame:
   { phase, ball, height, bowler, fielder, trail, pitched }. Positions are { x, y } in the same 0 to 1 frame as
   the fielders. The trail is a muted line through the ball's path so far; once the ball has bounced (`pitched`)
   a warning ring marks where it pitched, which is the thing a bowler is judged on and stays on screen, at the
   trail's second point; a fielder converging on the ball (`fielder`, or several) is an accent dot; in the
   run-up the bowler is a negative dot and the ball is not drawn (the batters, below, are); from the release the ball is a text-coloured
   dot whose size is its height (radius 2.6 plus 0.32 per metre up to 12), the convention of every top-down
   replay. The part draws the instant it is given and owns no clock: the screen steps it, and holds it still
   under prefers-reduced-motion. The figure's accessible name stays the ground's; the screen says what
   happened.

   THE BATTERS (item 21 of the review of 2026-11-23): `frame.batters` is the striker and the non-striker at that
   instant, { x, y, striker, out, label }, in the same 0 to 1 frame. Each is a hollow ring in the text colour, so a
   batter reads apart from the fielders' filled dots by shape and not only by colour; a batter who is out (`out`) is
   the same ring dashed in the faint text colour. They are drawn in every phase, the run-up included, because they
   stand at their creases from the start, and the screen moves them along the pitch as they run. `frame.runs` is the
   runs they have completed by then, written beside the pitch ("2 runs") while it is above 0. Both arrive counted
   and placed by the game: the part draws where it is told and counts nothing. Because the figure is an image, the
   batters are also said in a description it points to ("Batters: striker; non-striker, out. 1 run completed."),
   each with its `label` first when the screen gives one.

   The outfield, its border, the pitch and the fielding-circle line are all tokens, so
   the drawn surface follows the theme like everything else. */
const STRIKER = [160, 127];
const ROPE = { cx: 160, cy: 160, r: 152 };
const LABEL_ROOM = 30;

/* Where a ray from the striker's stumps at this angle meets the rope (the shots' convention: 0 runs down the
   page, 90 to the left). */
function ropePoint(angle) {
  const rad = (angle * Math.PI) / 180, dx = -Math.sin(rad), dy = Math.cos(rad);
  const ox = STRIKER[0] - ROPE.cx, oy = STRIKER[1] - ROPE.cy;
  const b = ox * dx + oy * dy, c = ox * ox + oy * oy - ROPE.r * ROPE.r;
  const t = -b + Math.sqrt(b * b - c);
  return [STRIKER[0] + dx * t, STRIKER[1] + dy * t];
}
/* The batters as words, for the description the figure points to: the part says what it was given and no more. */
function battersSaid(frame) {
  const said = frame.batters.map((b) => (b.label ? b.label + ", " : "") + (b.striker ? "striker" : "non-striker") + (b.out ? ", out" : "")).join("; ");
  return "Batters: " + said + "." + (frame.runs > 0 ? " " + frame.runs + (frame.runs === 1 ? " run" : " runs") + " completed." : "");
}
/* One instant of a delivery: the trail, the bounce ring, whoever is chasing, then the bowler in the run-up or the
   ball, its height its size. Drawn after the fielders, so the ball is never hidden by one. */
function deliveryMarks(frame, px) {
  const h = React.createElement;
  const at = (p) => [px(p.x), px(p.y)];
  const trail = frame.trail || [];
  const chasing = frame.fielder ? (Array.isArray(frame.fielder) ? frame.fielder : [frame.fielder]) : [];
  const marks = [];
  // The batters first: under the ball, over the fielders.
  (frame.batters || []).forEach((b, i) => marks.push(h("circle", { key: "bat" + i, className: "fr-bat" + (b.out ? " out" : ""), cx: at(b)[0].toFixed(1), cy: at(b)[1].toFixed(1), r: 4.6 })));
  if (frame.runs > 0) marks.push(h("text", { key: "runs", className: "fr-runs", x: 176, y: 163 }, frame.runs + (frame.runs === 1 ? " run" : " runs")));
  if (trail.length > 1) marks.push(h("polyline", { key: "trail", className: "fr-trail", points: trail.map((p) => at(p).map((v) => v.toFixed(1)).join(",")).join(" ") }));
  if (frame.pitched && trail.length > 1) marks.push(h("circle", { key: "pitched", className: "fr-pitched", cx: at(trail[1])[0].toFixed(1), cy: at(trail[1])[1].toFixed(1), r: 3.5 }));
  chasing.forEach((p, i) => marks.push(h("circle", { key: "chase" + i, className: "fr-chase", cx: at(p)[0].toFixed(1), cy: at(p)[1].toFixed(1), r: 4.2 })));
  if (frame.phase === "RunUp") {
    if (frame.bowler) marks.push(h("circle", { key: "bowler", className: "fr-bowler", cx: at(frame.bowler)[0].toFixed(1), cy: at(frame.bowler)[1].toFixed(1), r: 4.2 }));
  } else if (frame.ball) {
    const r = 2.6 + Math.min(12, Math.max(0, frame.height || 0)) * 0.32;
    marks.push(h("circle", { key: "ball", className: "fr-ball", cx: at(frame.ball)[0].toFixed(1), cy: at(frame.ball)[1].toFixed(1), r: r.toFixed(2) }));
  }
  return h("g", { key: "frame", className: "fr" }, marks);
}

export function Ground({ fielders = [], shots = [], sectors, frame, onMove, grip = 10, step = 0.02, describe, sides = false, leftHanded = false, label = "Field placings", style, ...rest }) {
  const h = React.createElement;
  const { Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const px = (v) => 8 + v * 304;
  const movable = typeof onMove === "function";
  const id = "cm-gr-" + React.useId().replace(/[^A-Za-z0-9_-]/g, "");
  const svgRef = React.useRef(null);
  const [held, setHeld] = React.useState(null);
  const [said, setSaid] = React.useState("");
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const round = (v) => Math.round(v * 1000) / 1000;
  const nameOf = (i) => (fielders[i] ? fielders[i].label : "") + (fielders[i] && fielders[i].keeper ? ", wicketkeeper" : "");
  /* MOTION ("Fielders when the field changes"): a fielder is followed by his position's name across two fields, so when
     the field changes each one glides from the old place to the new over --duration-move. One the manager is dragging
     follows the pointer with no glide and settles where he is dropped. A label moves with its man. Reduced motion: the
     fielders are drawn in the new field. */
  const seenPos = {};
  const posKeys = fielders.map((f, i) => {
    const name = f.label || String(i);
    seenPos[name] = (seenPos[name] || 0) + 1;
    return seenPos[name] > 1 ? name + ":" + seenPos[name] : name;
  });
  const labelAt = (f, x, y) => ({ x: 0, y: 0, className: "t", style: { transform: "translate(" + x + "px," + y + "px)" } });
  const say = (text, i, at) => setSaid(text + (describe && at ? " " + describe(i, { x: round(at.x), y: round(at.y) }) : ""));
  const drop = () => {
    if (!held) return;
    const at = { x: round(held.x), y: round(held.y) };
    setHeld(null);
    say("Put down " + nameOf(held.index) + ".", held.index, at);
    onMove(held.index, at);
  };
  const cancel = (word) => {
    if (!held) return;
    setHeld(null);
    setSaid((word || "Put back ") + nameOf(held.index) + ".");
  };
  // What the keys do while a man is held; the roving group (below) calls this first and stands aside once it
  // has prevented the default, so an arrow moves the man instead of the focus.
  const heldKeys = (e) => {
    if (!held) return;
    const k = e.key;
    const dx = k === "ArrowLeft" ? -1 : k === "ArrowRight" ? 1 : 0, dy = k === "ArrowUp" ? -1 : k === "ArrowDown" ? 1 : 0;
    if (dx || dy) {
      e.preventDefault();
      const by = (e.shiftKey ? 5 : 1) * step;
      const at = { x: clamp(held.x + dx * by), y: clamp(held.y + dy * by) };
      setHeld({ ...held, ...at });
      say("", held.index, at);
    } else if (k === "Enter" || k === " ") { e.preventDefault(); drop(); }
    else if (k === "Escape") { e.preventDefault(); e.stopPropagation(); cancel(); }
    else if (k === "Tab") cancel();
  };
  const nav = Keyboard.useRoving({ selector: "[data-mover]", orientation: "both" }, { onKeyDown: heldKeys });
  React.useEffect(() => {
    if (!held || held.by !== "pointer") return undefined;
    const off = (e) => { if (e.key === "Escape") { setHeld(null); setSaid("Put back " + nameOf(held.index) + "."); } };
    document.addEventListener("keydown", off);
    return () => document.removeEventListener("keydown", off);
  }, [held && held.index, held && held.by]);
  // A pixel on the figure as a place on the ground, and how many pixels a unit of the drawing is.
  const place = (e) => {
    const r = svgRef.current.getBoundingClientRect();
    const per = r.width ? BOX[2] / r.width : 1;
    return { x: (BOX[0] + (e.clientX - r.left) * per - 8) / 304, y: (BOX[1] + (e.clientY - r.top) * per - 8) / 304, per, left: r.left, top: r.top };
  };
  const pointer = movable ? {
    onPointerDown: (e) => {
      if (e.button) return;
      const p = place(e);
      let best = null;
      fielders.forEach((f, i) => {
        if (f.fixed) return;
        const d = Math.hypot((px(f.x) - BOX[0]) / p.per + p.left - e.clientX, (px(f.y) - BOX[1]) / p.per + p.top - e.clientY);
        if (d <= grip && (!best || d < best.d)) best = { i, d };
      });
      if (!best) return;
      e.preventDefault();
      if (svgRef.current.setPointerCapture) { try { svgRef.current.setPointerCapture(e.pointerId); } catch (x) { /* a synthetic pointer */ } }
      setHeld({ index: best.i, x: clamp(p.x), y: clamp(p.y), by: "pointer" });
    },
    onPointerMove: (e) => { if (held && held.by === "pointer") { const p = place(e); setHeld({ ...held, x: clamp(p.x), y: clamp(p.y) }); } },
    onPointerUp: (e) => {
      if (!held || held.by !== "pointer") return;
      const p = place(e);
      const at = { x: round(clamp(p.x)), y: round(clamp(p.y)) };
      if (svgRef.current.releasePointerCapture) { try { svgRef.current.releasePointerCapture(e.pointerId); } catch (x) { /* already released */ } }
      setHeld(null);
      say("Put down " + nameOf(held.index) + ".", held.index, at);
      onMove(held.index, at);
    },
    onPointerCancel: () => cancel(),
  } : null;
  const n = sectors ? sectors.length : 0;
  const wedges = n ? sectors.map((s, i) => {
    const from = s.from != null ? s.from : (i * 360) / n, to = s.to != null ? s.to : ((i + 1) * 360) / n;
    const steps = Math.max(1, Math.ceil((to - from) / 5));
    const edge = ropePoint(from);
    const mid = ropePoint((from + to) / 2);
    const out = [mid[0] - STRIKER[0], mid[1] - STRIKER[1]], len = Math.sqrt(out[0] * out[0] + out[1] * out[1]) || 1;
    const at = [mid[0] + (out[0] / len) * LABEL_ROOM * 0.55, mid[1] + (out[1] / len) * LABEL_ROOM * 0.55];
    let pts = STRIKER.join(",");
    for (let k = 0; k <= steps; k++) pts += " " + ropePoint(from + ((to - from) * k) / steps).map((v) => v.toFixed(1)).join(",");
    return h("g", { key: "sec" + i },
      s.weight > 0 ? h("polygon", { points: pts, className: "sec", fillOpacity: (0.03 + Math.min(1, s.weight) * 0.17).toFixed(3) }) : null,
      h("line", { x1: STRIKER[0], y1: STRIKER[1], x2: edge[0].toFixed(1), y2: edge[1].toFixed(1), className: "sec-edge" }),
      h("text", { x: at[0].toFixed(1), y: (at[1] - 2.5).toFixed(1), className: "sn" }, s.label),
      s.value != null && s.value !== "" ? h("text", { x: at[0].toFixed(1), y: (at[1] + 10).toFixed(1), className: "sv" + (s.peak ? " peak" : "") }, String(s.value)) : null);
  }) : null;
  const BOX = n ? [-LABEL_ROOM, -LABEL_ROOM, 320 + LABEL_ROOM * 2, 320 + LABEL_ROOM * 2] : [0, 0, 320, 320];
  const box = BOX.join(" ");
  const batting = !movable && frame && frame.batters && frame.batters.length > 0;
  const at = (f, i) => (held && held.index === i ? { x: held.x, y: held.y } : f);
  const men = movable ? [
    h("g", Object.assign({ key: "men", role: "group", "aria-label": "Fielders" }, nav, { onBlur: (e) => { if (held && held.by === "keys" && !e.currentTarget.contains(e.relatedTarget)) cancel(); } }),
      fielders.map((f, i) => {
        const p = at(f, i), on = held && held.index === i;
        const props = f.fixed ? { key: "m" + posKeys[i], className: "mv fixed" } : {
          key: "m" + posKeys[i], className: "mv" + (on ? " held" : ""), role: "button", "data-mover": "", "aria-pressed": !!on, "aria-label": nameOf(i), "aria-describedby": id + "-how",
          onClick: (e) => { if (e.detail === 0) { if (held) drop(); else { setHeld({ index: i, x: f.x, y: f.y, by: "keys" }); say("Picked up " + nameOf(i) + ".", i, f); } } },
        };
        return h("g", props,
          h("circle", { cx: px(p.x), cy: px(p.y), r: 4.5, className: f.keeper ? "k" : "f" }),
          f.fixed ? null : h("circle", { cx: px(p.x), cy: px(p.y), r: 9, className: "fx" }),
          h("text", labelAt(f, px(p.x), px(p.y) + (f.below ? 14 : -8)), f.label));
      })),
  ] : [
    fielders.map((f, i) => h("circle", { key: "f" + posKeys[i], cx: px(f.x), cy: px(f.y), r: 4.5, className: f.keeper ? "k" : "f" })),
    fielders.map((f, i) => h("text", Object.assign({ key: "t" + posKeys[i] }, labelAt(f, px(f.x), px(f.y) + (f.below ? 14 : -8))), f.label)),
  ];
  return h("svg", Object.assign({ ref: svgRef, viewBox: box, role: movable ? "group" : "img", "aria-label": label, "aria-describedby": batting ? id + "-bat" : undefined, className: "cm-ground",
      style: Object.assign({ display: "block", width: "100%", height: "auto" }, movable ? { touchAction: "none" } : null, style) }, pointer, rest),
    batting ? h("desc", { id: id + "-bat" }, battersSaid(frame)) : null,
    movable ? h("desc", { id: id + "-how" }, "Enter or Space picks the fielder up. The arrow keys move the fielder, Shift for larger steps. Enter or Space puts the fielder down, Escape puts the fielder back. Without a pointer, the arrow keys also choose the fielder.") : null,
    h("circle", { cx: 160, cy: 160, r: 152, className: "fd" }),
    wedges,
    h("circle", { cx: 160, cy: 160, r: 92, className: "ring" }),
    shots.map((s, i) => {
      const rad = (s.angle * Math.PI) / 180;
      const len = 40 + Math.min(1, (s.runs || 1) / 6) * 108;
      return h("line", { key: i, x1: 160, y1: 127, x2: 160 - Math.sin(rad) * len, y2: 127 + Math.cos(rad) * len,
        className: "shot" + (s.runs >= 4 ? " four" : "") });
    }),
    h("rect", { x: 151, y: 118, width: 18, height: 84, rx: 1, className: "pitch" }),
    h("line", { x1: 151, y1: 127, x2: 169, y2: 127, className: "crease" }),
    h("line", { x1: 151, y1: 193, x2: 169, y2: 193, className: "crease" }),
    men,
    movable && held ? h("circle", { key: "grip", cx: px(held.x), cy: px(held.y), r: 8, className: "grip" }) : null,
    frame ? deliveryMarks(frame, px) : null,
    sides ? h("text", { x: 40, y: 312, className: "side" }, leftHanded ? "Leg side" : "Off side") : null,
    sides ? h("text", { x: 280, y: 312, className: "side end" }, leftHanded ? "Off side" : "Leg side") : null,
    movable ? h("g", { key: "said", role: "status", "aria-live": "polite" }, h("text", { x: 0, y: 0, className: "sr" }, said)) : null);
}

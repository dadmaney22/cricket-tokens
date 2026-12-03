import React from "react";

/* Where a batter scores: the ground as an ellipse, the pitch in the middle, a line from the pitch to
   where each scoring shot went. Boundaries are mint and heavy with a dot at the rope (a six is a ringed
   dot), singles and twos are grey and light. `field` places named fielders. Mint is a boundary, never
   "good": a legend or a caption should say so. Pass shots as { a: angle in degrees from straight, runs,
   d: 0..1 depth for short shots }.

   `width` and `height` are NUMBERS and stay numbers: they are the drawing's own coordinate space (the viewBox the ellipse,
   the pitch and every line are computed in) and its largest width, not a size on the page. The svg is 100% of its
   container up to that, so a screen sizes the wheel by the container it sits in; it passes the numbers only to change the
   drawing's proportions.

   A fielder's name sits above his dot. A fourth member of his tuple, true, puts it below, as Ground's `below` does.
   `spread` (X-35, 2026-11-22; off by default, so a board's wheel is drawn as it was) places each name where it
   clears the names and dots already drawn: above, else below, else to the right, else to the left, else above after
   all. Two close catchers, or mid-off and the bowler, otherwise print one name over the other. The widths are an
   estimate (a name's letters at the label's size), which is enough to tell two names apart and no more.

   THE BATTER IS AT THE TOP (review item 19, the user, 2026-11-23): the striker's stumps sit above the middle and a
   straight drive runs down the page to the bowler's end, as Ground and the field the screens pass are drawn (keeper's
   end north). It was drawn the other way up, a straight drive going up; the shots are turned a half-turn about the
   middle (not mirrored, which would swap off and leg), and `field`, already in Ground's frame, is not moved.

   Written with React.createElement (X-35): the source is then the bundle's own code, as PitchMap's is. */
/* `card`: the moment card's drawing, 300 by 260 (board CardMilestone, 2026-11-23), where the screen cannot pass numbers. */
/* MOTION ("Charts building ball by ball"): a new shot's line draws out from the pitch to where the ball went, over
   --duration-enter (times by --motion-scale). The wheel as first drawn is drawn whole. Reduced motion: the line in place. */
export function WagonWheel({ shots = [], field, spread, card = false, width = card ? 300 : 380, height = card ? 260 : 300, style, ...rest }) {
  const h = React.createElement;
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const shotKeys = shots.map((x, i) => i + ":" + x.a + ":" + x.runs);
  const arrived = Motion.useArrivals(shotKeys);
  const W = width, H = height, cx = W / 2, cy = H / 2, rx = W / 2 - 4, ry = H / 2 - 4, oy = cy - H * 0.06;
  const end = (a, f) => { const t = a * Math.PI / 180, k = 1 / Math.sqrt((Math.sin(t) / rx) ** 2 + (Math.cos(t) / ry) ** 2); return [cx - Math.sin(t) * k * f, oy + Math.cos(t) * k * f]; };
  const men = field ? field.map((f) => ({ X: cx + (f[0] - 0.5) * 2 * rx * 0.95, Y: cy + (f[1] - 0.5) * 2 * ry * 0.95, label: f[2], below: f[3] === true })) : [];
  // Where a name may go, as its baseline and anchor, and the box it then covers: 11px type, about 6.4 a letter.
  const spot = (m, where) => {
    const w = String(m.label == null ? "" : m.label).length * 6.4, t = 11;
    if (where === "below") return { x: m.X, y: m.Y + 15, anchor: "middle", box: [m.X - w / 2, m.Y + 5, m.X + w / 2, m.Y + 5 + t] };
    if (where === "right") return { x: m.X + 8, y: m.Y + 4, anchor: "start", box: [m.X + 8, m.Y - 6, m.X + 8 + w, m.Y - 6 + t] };
    if (where === "left") return { x: m.X - 8, y: m.Y + 4, anchor: "end", box: [m.X - 8 - w, m.Y - 6, m.X - 8, m.Y - 6 + t] };
    return { x: m.X, y: m.Y - 8, anchor: "middle", box: [m.X - w / 2, m.Y - 8 - t + 2, m.X + w / 2, m.Y - 6] };
  };
  const hit = (a, b) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
  const taken = [];
  const dots = men.map((m) => [m.X - 5, m.Y - 5, m.X + 5, m.Y + 5]);
  const placed = men.map((m, i) => {
    const first = m.below ? "below" : "above";
    let at = spot(m, first);
    if (spread) {
      const free = (s) => s.box[0] >= 0 && s.box[2] <= W && s.box[1] >= 0 && s.box[3] <= H && !taken.some((b) => hit(s.box, b)) && !dots.some((b, j) => j !== i && hit(s.box, b));
      const order = [first, first === "below" ? "above" : "below", "right", "left"];
      for (let k = 0; k < order.length; k++) { const s = spot(m, order[k]); if (free(s)) { at = s; break; } }
      taken.push(at.box);
    }
    return at;
  });
  return h("svg", Object.assign({ viewBox: "0 0 " + W + " " + H, width: "100%", style: Object.assign({ maxWidth: W, display: "block" }, style), role: "img", "aria-label": "Scoring shots" }, rest),
    h("ellipse", { cx, cy, rx, ry, style: { fill: "var(--outfield)", stroke: "var(--outfield-border)", strokeWidth: 1.5 } }),
    h("ellipse", { cx, cy, rx: rx * 0.93, ry: ry * 0.93, style: { fill: "none", stroke: "var(--fielding-circle)" } }),
    h("ellipse", { cx, cy, rx: rx * 0.5, ry: ry * 0.5, strokeDasharray: "3 4", style: { fill: "none", stroke: "var(--fielding-circle)" } }),
    h("rect", { x: cx - W * 0.02, y: cy - H * 0.11, width: W * 0.04, height: H * 0.22, rx: "1", opacity: ".75", style: { fill: "var(--pitch-strip)" } }),
    shots.map((x, i) => {
      const b = x.runs >= 4, f = x.runs === 6 ? 1 : b ? 0.9 : x.runs === 2 ? 0.6 : 0.32 + (x.d || 0) * 0.2, p = end(x.a, f);
      return h("g", { key: i, className: arrived(shotKeys[i]) ? "cm-shot-new" : undefined },
        h("line", { pathLength: 1, x1: cx, y1: oy, x2: p[0].toFixed(1), y2: p[1].toFixed(1), strokeWidth: b ? 1.8 : 1, opacity: b ? 1 : 0.55, strokeLinecap: "round", style: { stroke: b ? "var(--accent)" : "var(--text-secondary)" } }),
        b ? h("circle", { cx: p[0].toFixed(1), cy: p[1].toFixed(1), r: x.runs === 6 ? 3.4 : 2.4, strokeWidth: "1.5", style: { fill: x.runs === 6 ? "var(--outfield)" : "var(--accent)", stroke: "var(--accent)" } }) : null);
    }),
    field ? men.map((m, i) => h("g", { key: i },
      h("circle", { cx: m.X, cy: m.Y, r: "4", strokeWidth: "1.4", style: { fill: "var(--text-primary)", stroke: "var(--outfield)" } }),
      h("text", { x: placed[i].x, y: placed[i].y, textAnchor: placed[i].anchor, fontSize: "11", fontWeight: "600", strokeWidth: "3", paintOrder: "stroke", fontFamily: "Inter", style: { fill: "var(--text-primary)", stroke: "var(--outfield)" } }, m.label))) : null,
    h("circle", { cx, cy: oy, r: "2.5", style: { fill: "var(--focus-ring)" } }));
}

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

   The outfield, its border, the pitch and the fielding-circle line are all tokens, so
   the drawn surface follows the theme like everything else. */
export function Ground({ fielders = [], shots = [], sides = false, leftHanded = false, label = "Field placings", style, ...rest }) {
  const h = React.createElement;
  const px = (v) => 8 + v * 304;
  return h("svg", Object.assign({ viewBox: "0 0 320 320", role: "img", "aria-label": label, className: "cm-ground",
      style: Object.assign({ display: "block", width: "100%", height: "auto" }, style) }, rest),
    h("circle", { cx: 160, cy: 160, r: 152, className: "fd" }),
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
    fielders.map((f, i) => h("circle", { key: "f" + i, cx: px(f.x), cy: px(f.y), r: 4.5, className: f.keeper ? "k" : "f" })),
    fielders.map((f, i) => h("text", { key: "t" + i, x: px(f.x), y: px(f.y) + (f.below ? 14 : -8), className: "t" }, f.label)),
    sides ? h("text", { x: 40, y: 312, className: "side" }, leftHanded ? "Leg side" : "Off side") : null,
    sides ? h("text", { x: 280, y: 312, className: "side end" }, leftHanded ? "Off side" : "Leg side") : null);
}

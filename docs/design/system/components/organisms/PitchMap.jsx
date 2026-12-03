import React from "react";

/* Where a bowler's deliveries pitched, side-on to the crease: the strip in perspective, banded by
   length (yorker, full, good, short), each delivery a numbered disc coloured by its ball in the over
   with the Okabe-Ito key (ball-1 to ball-6), a wicket ringed in red. The count per band sits at the
   right of each band. The bands follow the concept (lightness is NOT ordered), so the band NAME is
   written on the pitch and the count is a number, never a colour read. At width < 140 the labels drop
   and only the discs and bands remain.

   Three additions (K1, 2026-11-18), each off until asked for, so an existing map draws as it did:
   `previous` ghosts the spell's earlier balls under the over's discs, small and faint, as the app's
   pitch view does; `spread` pushes overlapping discs apart until none cover another, so six balls on the
   same spot are still six readable numbers (the design's spread, forty passes, at most a few pixels a
   disc); `bands` takes the three cut points in metres where the game's own lengths change (the engine's
   are 1.5, 4.3 and 7.1), so a ball the engine called good is drawn in the good band and counted there.
   The default cuts, 1.5, 4.5 and 7, are the concept's sample. Rewritten from JSX to createElement with no
   change to what it draws (the bundle is concatenated, not compiled). */
const NAMES = [["Yorker", "var(--length-yorker)"], ["Full", "var(--length-full)"], ["Good", "var(--length-good)"], ["Short", "var(--length-short)"]];

/* The design's spread: discs pushed apart, each by half of what is missing, until none overlap. */
function spreadOut(points, radius) {
  const p = points.map((q) => q.slice()), min = radius * 2 + 1.5;
  for (let k = 0; k < 40; k++) {
    for (let i = 0; i < p.length; i++) {
      for (let j = i + 1; j < p.length; j++) {
        let dx = p[j][0] - p[i][0], dy = p[j][1] - p[i][1], d = Math.sqrt(dx * dx + dy * dy);
        if (d < 0.01) d = 0.01;
        if (d >= min) continue;
        const m = (min - d) / 2;
        let ux = dx / d, uy = dy / d;
        // Two discs on exactly the same spot have no direction between them: push them sideways.
        if (dx === 0 && dy === 0) { ux = 1; uy = 0; }
        p[i][0] -= ux * m; p[i][1] -= uy * m;
        p[j][0] += ux * m; p[j][1] += uy * m;
      }
    }
  }
  return p;
}

/* MOTION (the direction's "Charts building ball by ball", and board Subtle tile 2, the dust). A new delivery's disc drops
   onto its spot (--duration-land) and throws up a small puff of dust in its ball colour (--ball-1 to --ball-6) that
   spreads and fades (--duration-puff). The spell's earlier pitchings (`previous`) stay as faint scuffs, so a length
   visibly wears through a session. Times by --motion-scale; while the match is simulated quickly there is no puff.
   Reduced motion: the disc in place and the scuffs, no puff. */
export function PitchMap({ marks = [], previous = [], spread = false, bands: cuts, colourByBall = true, keyed, width = 200, style, ...rest }) {
  const h = React.createElement;
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const markKeys = marks.map((mk, i) => i + ":" + mk.x + ":" + mk.y);
  const landed = Motion.useArrivals(markKeys);
  const W = 200, H = 260, t = 26, b = 250, wt = 88, wb = 150;
  const y = (m) => t + m / 10 * (b - t), w = (m) => wt + m / 10 * (wb - wt), x = (f, m) => W / 2 + (f - 0.5) * w(m);
  const poly = (m1, m2, fill) => h("polygon", { points: x(0, m1) + "," + y(m1) + " " + x(1, m1) + "," + y(m1) + " " + x(1, m2) + "," + y(m2) + " " + x(0, m2) + "," + y(m2), style: { fill } });
  const edge = cuts && cuts.length === 3 ? cuts : [1.5, 4.5, 7];
  const lines = [0, edge[0], edge[1], edge[2], 10];
  const bands = NAMES.map((n, i) => [n[0], lines[i], lines[i + 1], n[1]]);
  const count = bands.map((bd) => marks.filter((mk) => mk.y * 10 >= bd[1] && mk.y * 10 < bd[2] + (bd[2] === 10 ? 0.001 : 0)).length);
  const small = width < 140;
  const radius = small ? 7 : 9;
  const spots = marks.map((mk) => [x(mk.x, mk.y * 10), y(mk.y * 10)]);
  const placed = spread ? spreadOut(spots, radius) : spots;
  return h("div", Object.assign({ style: Object.assign({ display: "grid", gap: 6, width }, style) }, rest),
    h("svg", { viewBox: "0 0 " + W + " " + H, width, style: { display: "block" }, role: "img", "aria-label": "Where the deliveries pitched" },
      poly(0, 10, "var(--pitch-surface)"),
      bands.map((bd, i) => h("g", { key: i }, poly(bd[1], bd[2], bd[3]))),
      [0, 1, 2].map((i) => h("rect", { key: i, x: W / 2 - 6 + i * 6 - 1.4, y: "4", width: "2.8", height: "20", rx: "1", style: { fill: "var(--text-primary)" } })),
      small ? null : bands.map((bd, i) => {
        const m = (bd[1] + bd[2]) / 2;
        return h("g", { key: "l" + i },
          h("text", { x: x(0, m) + 6, y: y(m) + 4, fontSize: "11", fontWeight: "700", opacity: ".75", fontFamily: "Inter", style: { fill: "var(--surface-panel)" } }, bd[0]),
          h("text", { x: x(1, m) - 6, y: y(m) + 4, textAnchor: "end", fontSize: "12", fontWeight: "800", fontFamily: "Inter", style: { fill: "var(--surface-panel)" } }, count[i]));
      }),
      previous.map((mk, i) => h("circle", { key: "p" + i, className: "ghost", cx: x(mk.x, mk.y * 10), cy: y(mk.y * 10), r: 3.6, style: { fill: "var(--surface-canvas)", fillOpacity: 0.55 } })),
      marks.map((mk, i) => {
        const ball = mk.ballInOver || i + 1, cx = placed[i][0], cy = placed[i][1];
        const ink = colourByBall ? "var(--ball-" + Math.min(6, Math.max(1, ball)) + ")" : "var(--text-secondary)";
        const fresh = landed(markKeys[i]);
        return h("g", { key: i, className: fresh ? "cm-land" : undefined },
          fresh ? h("circle", { className: "cm-puff", cx, cy, r: radius, "aria-hidden": "true", style: { stroke: ink } }) : null,
          h("circle", { className: "disc", cx, cy, r: radius, strokeWidth: mk.wicket ? 2.5 : 1.5, style: { fill: colourByBall ? "var(--ball-" + Math.min(6, Math.max(1, ball)) + ")" : "var(--text-secondary)", stroke: mk.wicket ? "var(--negative)" : "var(--surface-panel)" } }),
          h("text", { x: cx, y: cy + 4, textAnchor: "middle", fontSize: small ? 9 : 10, fontWeight: "700", fontFamily: "Inter", style: { fill: "var(--surface-panel)" } }, ball));
      })),
    keyed ? h("div", { style: { display: "flex", gap: 8, fontSize: "var(--font-micro)", color: "var(--text-muted)", alignItems: "center", flexWrap: "wrap" } },
      h("span", null, "Ball in over"),
      [1, 2, 3, 4, 5, 6].map((n) => h("span", { key: n, style: { display: "inline-flex", gap: 3, alignItems: "center" } },
        h("i", { style: { width: 9, height: 9, borderRadius: "50%", background: "var(--ball-" + n + ")", display: "inline-block" } }), n))) : null);
}

import React from "react";

/* Where a batter scores: the ground as an ellipse, the pitch in the middle, a line from the pitch to
   where each scoring shot went. Boundaries are mint and heavy with a dot at the rope (a six is a ringed
   dot), singles and twos are grey and light. `field` places named fielders. Mint is a boundary, never
   "good": a legend or a caption should say so. Pass shots as { a: angle in degrees from straight, runs,
   d: 0..1 depth for short shots }. */
export function WagonWheel({ shots = [], field, width = 380, height = 300, style, ...rest }) {
  const W = width, H = height, cx = W / 2, cy = H / 2, rx = W / 2 - 4, ry = H / 2 - 4, oy = cy + H * 0.06;
  const end = (a, f) => { const t = a * Math.PI / 180, k = 1 / Math.sqrt((Math.sin(t) / rx) ** 2 + (Math.cos(t) / ry) ** 2); return [cx + Math.sin(t) * k * f, oy - Math.cos(t) * k * f]; };
  return <svg viewBox={"0 0 " + W + " " + H} width="100%" style={Object.assign({ maxWidth: W, display: "block" }, style)} role="img" aria-label="Scoring shots" {...rest}>
    <ellipse cx={cx} cy={cy} rx={rx} ry={ry} style={{ fill: "var(--outfield)", stroke: "var(--outfield-border)", strokeWidth: 1.5 }} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.93} ry={ry * 0.93} style={{ fill: "none", stroke: "var(--fielding-circle)" }} />
    <ellipse cx={cx} cy={cy} rx={rx * 0.5} ry={ry * 0.5} strokeDasharray="3 4" style={{ fill: "none", stroke: "var(--fielding-circle)" }} />
    <rect x={cx - W * 0.02} y={cy - H * 0.11} width={W * 0.04} height={H * 0.22} rx="1" opacity=".75" style={{ fill: "var(--pitch-strip)" }} />
    {shots.map((x, i) => {
      const b = x.runs >= 4, f = x.runs === 6 ? 1 : b ? 0.9 : x.runs === 2 ? 0.6 : 0.32 + (x.d || 0) * 0.2, p = end(x.a, f);
      return <g key={i}>
        <line x1={cx} y1={oy} x2={p[0].toFixed(1)} y2={p[1].toFixed(1)} strokeWidth={b ? 1.8 : 1} opacity={b ? 1 : 0.55} strokeLinecap="round" style={{ stroke: b ? "var(--accent)" : "var(--text-secondary)" }} />
        {b ? <circle cx={p[0].toFixed(1)} cy={p[1].toFixed(1)} r={x.runs === 6 ? 3.4 : 2.4} strokeWidth="1.5" style={{ fill: x.runs === 6 ? "var(--outfield)" : "var(--accent)", stroke: "var(--accent)" }} /> : null}
      </g>;
    })}
    {field ? field.map((f, i) => { const X = cx + (f[0] - 0.5) * 2 * rx * 0.95, Y = cy + (f[1] - 0.5) * 2 * ry * 0.95;
      return <g key={i}><circle cx={X} cy={Y} r="4" strokeWidth="1.4" style={{ fill: "var(--text-primary)", stroke: "var(--outfield)" }} />
        <text x={X} y={Y - 8} textAnchor="middle" fontSize="11" fontWeight="600" strokeWidth="3" paintOrder="stroke" fontFamily="Inter" style={{ fill: "var(--text-primary)", stroke: "var(--outfield)" }}>{f[2]}</text></g>; }) : null}
    <circle cx={cx} cy={oy} r="2.5" style={{ fill: "var(--focus-ring)" }} />
  </svg>;
}

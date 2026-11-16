import React from "react";

/* COMPARISON — two players, shape first and figures second.

   A fixed axis set, or the shapes are not comparable: pass the same `axes` for both
   players every time. Six batting axes by default, all engine-resolved:
   technique v pace / spin / swing, power, timing, placement. A bowler takes the
   mirrored set — pace, seam, swing, control, turn, drift.

   Mental attributes are HIDDEN by design and never appear here: a radio point for
   something the manager cannot know would be the false precision the whole
   representation layer exists to remove.

   The figures print in the legend beneath, because a radar is a shape and a shape is
   not a number. Two players, two colours, and the second is dashed as well as
   differently coloured. */

export function Radar({ axes = [], players = [], max = 20, size = 220, style, ...rest }) {
  const n = axes.length;
  const c = size / 2;
  const r = c - 26;
  const pt = (i, v) => {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const d = (Math.max(0, Math.min(1, v / max))) * r;
    return [c + Math.cos(a) * d, c + Math.sin(a) * d];
  };
  const colours = ["var(--accent)", "var(--ball-2)"];

  return (
    <div style={{ display: "grid", gap: "var(--space-4)", justifyItems: "center", ...style }} {...rest}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} role="img"
        aria-label={`Comparison across ${axes.join(", ")}`}>
        {[0.25, 0.5, 0.75, 1].map((ring) => (
          <polygon
            key={ring}
            points={axes.map((_, i) => pt(i, max * ring).join(",")).join(" ")}
            fill="none" stroke="var(--divider)" strokeWidth="1"
          />
        ))}
        {axes.map((_, i) => {
          const [x, y] = pt(i, max);
          return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--divider)" strokeWidth="1" />;
        })}
        {players.map((p, pi) => (
          <polygon
            key={pi}
            points={p.values.map((v, i) => pt(i, v).join(",")).join(" ")}
            fill={colours[pi]} fillOpacity={pi === 0 ? 0.18 : 0.12}
            stroke={colours[pi]} strokeWidth="1.6"
            strokeDasharray={pi === 1 ? "4 3" : undefined}
          />
        ))}
        {axes.map((a, i) => {
          const [x, y] = pt(i, max * 1.22);
          return (
            <text key={a} x={x} y={y} textAnchor="middle" dominantBaseline="middle"
              style={{ fontSize: 8, fill: "var(--text-muted)", fontFamily: "var(--font-sans)" }}>
              {a}
            </text>
          );
        })}
      </svg>

      <div style={{ display: "grid", gap: "var(--space-2)", width: "100%" }}>
        {players.map((p, pi) => (
          <div key={pi} style={{
            display: "flex", alignItems: "center", gap: "var(--space-3)",
            fontSize: "var(--font-micro)", lineHeight: "var(--line-micro)",
          }}>
            <i style={{
              width: 10, height: 10, flex: "none", borderRadius: 2,
              background: colours[pi], opacity: pi === 1 ? 0.7 : 1,
            }} />
            <b style={{ color: "var(--text-primary)", fontWeight: "var(--weight-semibold)" }}>{p.name}</b>
            <span style={{
              marginLeft: "auto", color: "var(--text-muted)",
              fontVariantNumeric: "tabular-nums lining-nums",
            }}>{p.values.join(" · ")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

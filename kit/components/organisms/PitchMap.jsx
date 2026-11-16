import React from "react";

/* Where a bowler's deliveries pitched, side-on to the crease: the strip in perspective, banded by
   length (yorker, full, good, short), each delivery a numbered disc coloured by its ball in the over
   with the Okabe-Ito key (ball-1 to ball-6), a wicket ringed in red. The count per band sits at the
   right of each band. The bands follow the concept (lightness is NOT ordered), so the band NAME is
   written on the pitch and the count is a number, never a colour read. At width < 140 the labels drop
   and only the discs and bands remain. */
export function PitchMap({ marks = [], colourByBall = true, keyed, width = 200, style, ...rest }) {
  const W = 200, H = 260, t = 26, b = 250, wt = 88, wb = 150;
  const y = m => t + m / 10 * (b - t), w = m => wt + m / 10 * (wb - wt), x = (f, m) => W / 2 + (f - 0.5) * w(m);
  const poly = (m1, m2, fill) => <polygon points={x(0, m1) + "," + y(m1) + " " + x(1, m1) + "," + y(m1) + " " + x(1, m2) + "," + y(m2) + " " + x(0, m2) + "," + y(m2)} style={{ fill }} />;
  const bands = [["Yorker", 0, 1.5, "var(--length-yorker)"], ["Full", 1.5, 4.5, "var(--length-full)"], ["Good", 4.5, 7, "var(--length-good)"], ["Short", 7, 10, "var(--length-short)"]];
  const count = bands.map(bd => marks.filter(mk => mk.y * 10 >= bd[1] && mk.y * 10 < bd[2] + (bd[2] === 10 ? 0.001 : 0)).length);
  const small = width < 140;
  return <div style={Object.assign({ display: "grid", gap: 6, width }, style)} {...rest}>
    <svg viewBox={"0 0 " + W + " " + H} width={width} style={{ display: "block" }} role="img" aria-label="Where the deliveries pitched">
      {poly(0, 10, "var(--pitch-surface)")}
      {bands.map((bd, i) => <g key={i}>{poly(bd[1], bd[2], bd[3])}</g>)}
      {[0, 1, 2].map(i => <rect key={i} x={W / 2 - 6 + i * 6 - 1.4} y="4" width="2.8" height="20" rx="1" style={{ fill: "var(--text-primary)" }} />)}
      {small ? null : bands.map((bd, i) => { const m = (bd[1] + bd[2]) / 2;
        return <g key={"l" + i}><text x={x(0, m) + 6} y={y(m) + 4} fontSize="11" fontWeight="700" opacity=".75" fontFamily="Inter" style={{ fill: "var(--surface-panel)" }}>{bd[0]}</text>
          <text x={x(1, m) - 6} y={y(m) + 4} textAnchor="end" fontSize="12" fontWeight="800" fontFamily="Inter" style={{ fill: "var(--surface-panel)" }}>{count[i]}</text></g>; })}
      {marks.map((mk, i) => { const ball = mk.ballInOver || i + 1, m = mk.y * 10, cx = x(mk.x, m), cy = y(m);
        return <g key={i}><circle cx={cx} cy={cy} r={small ? 7 : 9} strokeWidth={mk.wicket ? 2.5 : 1.5} style={{ fill: colourByBall ? "var(--ball-" + Math.min(6, Math.max(1, ball)) + ")" : "var(--text-secondary)", stroke: mk.wicket ? "var(--negative)" : "var(--surface-panel)" }} />
          <text x={cx} y={cy + 4} textAnchor="middle" fontSize={small ? 9 : 10} fontWeight="700" fontFamily="Inter" style={{ fill: "var(--surface-panel)" }}>{ball}</text></g>; })}
    </svg>
    {keyed ? <div style={{ display: "flex", gap: 8, fontSize: "var(--font-micro)", color: "var(--text-muted)", alignItems: "center", flexWrap: "wrap" }}>
      <span>Ball in over</span>{[1, 2, 3, 4, 5, 6].map(n => <span key={n} style={{ display: "inline-flex", gap: 3, alignItems: "center" }}><i style={{ width: 9, height: 9, borderRadius: "50%", background: "var(--ball-" + n + ")", display: "inline-block" }} />{n}</span>)}
    </div> : null}
  </div>;
}

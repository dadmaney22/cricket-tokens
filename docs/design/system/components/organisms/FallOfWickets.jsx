import React from "react";

/* The fall of wickets as the Stats tab draws it (review item 31, 2026-11-23): a labelled runs line, RUNS at its left, ticks
   every fifty under it and the score at its end, each wicket a dot where it fell; then, under it, one row per wicket: the
   score at the fall in the display face ("1-51"), the batter, how out, the over ("14.3 ov"). No table header. The key
   under it says Score and Wicket in words.

   `total` is the innings' runs (the line's length), `totalLabel` what its end says ("289/4"), and each fall
   { score, runs, batter, howOut, over }, `runs` its place on the line. The part counts nothing: every figure arrives
   counted. The line is a picture with its words (`role="img"`, named by the falls in order); the rows are the way to
   read it. */
export function FallOfWickets({ total = 0, totalLabel, falls = [], step = 50, style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  const at = (runs) => (total > 0 ? Math.max(0, Math.min(100, (runs / total) * 100)) : 0) + "%";
  const ticks = [];
  for (let v = 0; v <= total; v += step) ticks.push(v);
  const said = falls.length ? "Wickets fell at " + falls.map((f) => f.score).join(", ") : "No wicket has fallen";

  return h("div", Object.assign({ className: "cm-fow", style }, rest),
    h("div", { className: "line" },
      h(Text, { role: "label", tone: "secondary" }, "Runs"),
      h("div", { className: "track", role: "img", "aria-label": said + (totalLabel ? ", " + totalLabel : "") },
        h("span", { className: "bar" }),
        falls.map((f, i) => h("span", { key: i, className: "wk", style: { left: at(f.runs) } })),
        totalLabel ? h(Text, { role: "caption", tone: "secondary", className: "end" }, totalLabel) : null),
      h("span", null),
      h("div", { className: "ticks", "aria-hidden": "true" }, ticks.map((v) => h("span", { key: v, style: { left: at(v) } }, v)))),
    falls.length ? h("ol", { className: "rows" }, falls.map((f, i) => h("li", { key: i },
      h("b", { className: "sc" }, f.score),
      h(Text, { role: "body", tone: "primary", className: "who" }, f.batter),
      h(Text, { role: "body", tone: "secondary" }, f.howOut),
      h(Text, { role: "body", tone: "secondary", className: "ov" }, f.over + " ov")))) : null,
    h("div", { className: "key" },
      h(Text, { role: "caption", tone: "secondary", as: "span" }, h("i", { className: "k-line", "aria-hidden": "true" }), "Score"),
      h(Text, { role: "caption", tone: "secondary", as: "span" }, h("i", { className: "k-dot", "aria-hidden": "true" }), "Wicket")));
}

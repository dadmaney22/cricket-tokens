import React from "react";

/* Morale as a needle on a half dial, so it never reads as one more bar meter beside stamina and form.
   0 is low, 1 high. The word after it carries the state; the dial is never alone. */
export function MoraleDial({ value = 0.5, word, label = "Morale", style, ...rest }) {
  const h = React.createElement;
  const v = Math.max(0, Math.min(1, value)), a = Math.PI * (1 - v);
  const x = 13 + Math.cos(a) * 9, y = 13 - Math.sin(a) * 9;
  return h("span", Object.assign({ className: "cm-morale", role: "img", "aria-label": label + ": " + (word || Math.round(v * 100) + "%"), style }, rest),
    h("svg", { viewBox: "0 0 26 15", "aria-hidden": "true" },
      h("path", { className: "arc", d: "M2 13 A11 11 0 0 1 24 13" }),
      h("line", { className: "ndl", x1: 13, y1: 13, x2: x.toFixed(1), y2: y.toFixed(1) }),
      h("circle", { className: "hub", cx: 13, cy: 13, r: 1.6 })),
    word ? h("span", null, word) : null);
}

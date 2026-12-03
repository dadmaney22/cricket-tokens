import React from "react";

/* Labelled horizontal bars with their figure: scoring by outcome, dismissals by type. The bar is the
   share of `max`; the figure is printed, so the bar never has to be read to a number. Tones: accent for
   runs scored, run for dots and singles, neg for wickets. */
export function BarList({ items = [], max, style, ...rest }) {
  const h = React.createElement;
  const top = max || Math.max(1, ...items.map((x) => x.max || x.value || 0));
  return h("div", Object.assign({ className: "cm-barlist", style }, rest),
    items.map((x, i) => h("div", { key: i, className: "r" },
      h("span", null, x.label),
      h("span", { className: "tr" }, h("i", { className: "cm-fillgrow" + (x.tone ? " " + x.tone : ""), style: { width: Math.max(0, Math.min(100, (x.value / (x.max || top)) * 100)) + "%" } })),
      h("b", null, x.display != null ? x.display : x.value))));
}

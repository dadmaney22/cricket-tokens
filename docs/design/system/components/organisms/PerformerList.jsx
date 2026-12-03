import React from "react";

/* The best of an innings as name and figure: top batters with runs (balls), top bowlers with their
   figures. Names left, figures right and tabular. RECORD: print the numbers. */
export function PerformerList({ items = [], style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-perf", style }, rest), items.map(([name, fig], i) => [h("span", { key: "n" + i }, name), h("b", { key: "f" + i }, fig)]));
}

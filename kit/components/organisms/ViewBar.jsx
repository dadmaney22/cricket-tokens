import React from "react";

/* The views of a player table and its tools: a segmented choice of views on the left, the table's own
   controls (Columns, filters) on the right. Meant for every player table, so they all switch the same way. */
export function ViewBar({ views = [], value, onChange, children, style, ...rest }) {
  const h = React.createElement;
  const Segmented = window.CricketManagerDesignSystem_9ca33b.Segmented;
  return h("div", Object.assign({ className: "cm-viewbar", style }, rest),
    h(Segmented, { options: views, value, onChange, label: "View" }), h("span", { className: "sp" }), children || null);
}

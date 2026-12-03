import React from "react";

/* A small table whose cells are shaded by level: control by length and line, runs by zone. Level 0 is
   muted text, 1 to 3 deepen the accent; a flagged cell (where he got out) gets a red ring. The figure is
   always printed in the cell. */
export function HeatGrid({ columns = [], rows = [], style, ...rest }) {
  const h = React.createElement;
  return h("table", Object.assign({ className: "cm-heat", style }, rest),
    h("thead", null, h("tr", null, h("th", null, ""), columns.map((c, i) => h("th", { key: i, scope: "col" }, c)))),
    h("tbody", null, rows.map((r, i) => h("tr", { key: i }, h("th", { scope: "row" }, r.label),
      r.cells.map((c, j) => h("td", { key: j, className: "h" + (c.level || 0) + (c.flag ? " hx" : ""), title: c.flag || undefined }, c.value))))));
}

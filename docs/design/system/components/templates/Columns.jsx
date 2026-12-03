import React from "react";

/* Equal columns for a summary: the innings break's three, post-match's tiles. A child can span with
   `style={{ gridColumn: "span 2" }}`. */
export function Columns({ count = 3, children, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-columns", style: Object.assign({ gridTemplateColumns: "repeat(" + count + ", minmax(0, 1fr))" }, style) }, rest), children);
}

import React from "react";

/* One delivery, as a circle. dot (blank), run, boundary (mint), wicket (red): the four the plan names;
   and two the timelines already draw, extra (blue tint) and pending (an empty dashed circle for a ball
   not yet bowled). The number or letter inside always says what happened, so colour is never alone.
   `small` is the 24px pip of a ball-feed row. */
const CLS = { run: "run", dot: "", boundary: "bnd", wicket: "wkt", extra: "ext", pending: "pend" };

export function Pip({ children, outcome = "dot", small, title, style, ...rest }) {
  const h = React.createElement;
  const body = children != null ? children : outcome === "dot" ? "·" : outcome === "wicket" ? "W" : null;
  return h("span", Object.assign({ className: "cm-pip " + (CLS[outcome] || "") + (small ? " sm" : ""), title, style }, rest),
    outcome === "pending" ? null : body);
}
Pip.outcomes = Object.keys(CLS);

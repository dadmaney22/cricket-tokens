import React from "react";

/* The body of most screens: a main column that takes the room, beside a rail of fixed width on the right.
   The rail is the decision column (384) on match day, or narrower (330) for a side panel. Both columns
   stack their children with a gap and never squeeze them; `grow` on a child of main fills the height. */
export function MainRail({ main, rail, railWidth = "decision", children, style, ...rest }) {
  const h = React.createElement;
  const w = railWidth === "narrow" ? "330px" : railWidth === "none" || !rail ? null : "var(--decision-column-width)";
  return h("div", Object.assign({ className: "cm-mainrail", style: Object.assign({ gridTemplateColumns: w ? "minmax(0, 1fr) " + w : "minmax(0, 1fr)" }, style) }, rest),
    h("div", { className: "main" }, main || children),
    w ? h("aside", { className: "rail" }, rail) : null);
}

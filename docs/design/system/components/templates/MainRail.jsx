import React from "react";

/* The body of most screens: a main column that takes the room, beside a rail of fixed width on the right.
   The rail is the decision column (384) on match day, or narrower (330) for a side panel. Both columns
   stack their children with a gap and never squeeze them; `grow` on a child of main fills the height.

   `fit` (X-35, 2026-11-22) keeps the body to the height it is given and scrolls each column inside itself, as the
   boards' fixed body does: a rail taller than the window no longer makes the main column as tall, so a child of
   main can share out what is left. Each column is then a keyboard stop, named by `mainLabel` and `railLabel`. */
export function MainRail({ main, rail, railWidth = "decision", fit, mainLabel, railLabel, children, style, ...rest }) {
  const h = React.createElement;
  const w = railWidth === "narrow" ? "330px" : railWidth === "none" || !rail ? null : "var(--decision-column-width)";
  const stop = (label) => fit ? { tabIndex: 0, role: "region", "aria-label": label } : null;
  return h("div", Object.assign({ className: "cm-mainrail" + (fit ? " fit" : ""), style: Object.assign({ gridTemplateColumns: w ? "minmax(0, 1fr) " + w : "minmax(0, 1fr)" }, style) }, rest),
    h("div", Object.assign({ className: "main" }, stop(mainLabel)), main || children),
    w ? h("aside", Object.assign({ className: "rail" }, stop(railLabel)), rail) : null);
}

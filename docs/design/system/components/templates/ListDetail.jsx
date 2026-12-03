import React from "react";

/* A list beside the detail of the item picked in it, inside one card: plans by bowler, the fields library.
   The list is a fixed width with a hairline after it; the detail takes the rest. `sections` divides the
   detail with a stronger rule, so "his plan" and "against each batter" read as two things. `height`
   fixes the pair's height and lets each side scroll on its own.
   `listWidth` is a pixel number or a CSS length, so a token can be passed: listWidth="var(--list-pane-width)". */
export function ListDetail({ list, sections, children, listWidth = 240, height, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-listdetail" + (height ? " fit" : ""),
    style: Object.assign({ gridTemplateColumns: (typeof listWidth === "number" ? listWidth + "px" : listWidth) + " minmax(0, 1fr)" }, height ? { height } : {}, style) }, rest),
    h("div", { className: "ld-list" }, list),
    h("div", { className: "ld-detail" }, sections ? sections.map((s, i) => h("section", { key: i, className: "ld-sec" }, s)) : children));
}

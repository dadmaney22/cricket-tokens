import React from "react";

/* A horizontal rule. rule is the faint line between rows (--divider): in a dense table the whitespace
   does the separating and the line only stops long rows wandering. section is the stronger line
   between the sections of a card or a rail (--border). It sets no margin; the space around it belongs
   to the part that places it. `strong` is the earlier way to say section, still read.

   marker (P2-02, the hub, U2, 2026-11-03) is a rule that says where something falls in a list, its
   `label` in the label role and the accent at the start, the line in the accent's border colour after
   it: "You last looked here" in the inbox and in News, where everything above it is new. It is a
   separator with the label as its name (`aria-label` may add the count: "You last looked here, 5 new").
   It is a fact about the list, so it is never pressable. */
export function Divider({ variant, strong, label, style, ...rest }) {
  const h = React.createElement;
  if (variant === "marker") {
    return h("div", Object.assign({ className: "cm-divider marker", role: "separator", "aria-label": label, style }, rest),
      h("span", { "aria-hidden": true }, label));
  }
  const v = variant === "section" || (!variant && strong) ? "section" : "rule";
  return h("hr", Object.assign({ className: "cm-divider " + v, style }, rest));
}
Divider.variants = ["rule", "section", "marker"];

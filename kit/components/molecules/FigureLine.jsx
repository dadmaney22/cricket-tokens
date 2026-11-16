import React from "react";

/* A quiet line of figures, icon, label and value, with no boxes: run rate, partnership, new ball. It
   closes a card or sits at the end of the score band; it is read, not studied. An item's `tone`
   ("warning" or "negative") inks the whole item, icon, label and value, for a figure that is a problem:
   a bowler planned over the format's limit keeps the warning ink in Tactics · Bowling's totals (10f),
   and the issue list beside it says why in words. */
export function FigureLine({ items = [], label = "Figures", style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("div", Object.assign({ className: "cm-figline", role: "list", "aria-label": label, style }, rest),
    items.map((it, i) => h("span", { key: i, role: "listitem", className: it.tone || undefined },
      it.icon ? (typeof it.icon === "string" ? h(Icon, { name: it.icon, size: 14 }) : it.icon) : null, it.label, " ", h("b", null, it.value))));
}

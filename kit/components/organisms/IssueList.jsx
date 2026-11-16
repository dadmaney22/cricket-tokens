import React from "react";

/* Problems that need a decision, each with its action. Negative for what stops play (an injury, an illegal
   field), warning for what the captain will otherwise decide. The glyph carries the tone as well as colour. */
export function IssueList({ items = [], label = "Problems", style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("div", Object.assign({ className: "cm-issues", role: "list", "aria-label": label, style }, rest),
    items.map((x, i) => h("div", { key: i, role: "listitem", className: "it" + (x.tone === "negative" ? " neg" : "") },
      h(Icon, { name: "alert", size: 15 }), h("span", null, h("b", null, x.title), x.text ? " " + x.text : null), x.action || null)));
}

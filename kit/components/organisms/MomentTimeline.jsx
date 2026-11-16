import React from "react";

/* The key moments of a match laid across its days (or sessions): one column each, a short line per
   event with its icon. Read left to right, it is the match's story; it never needs a chart. */
export function MomentTimeline({ columns = [], style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("div", Object.assign({ className: "cm-moments", style: Object.assign({ gridTemplateColumns: "repeat(" + Math.max(1, columns.length) + ", minmax(0, 1fr))" }, style) }, rest),
    columns.map((c, i) => h("div", { key: i },
      h("span", { className: "cm-text eyebrow" }, c.label),
      c.events.map((e, j) => h("div", { key: j, className: "ev" }, h("span", { className: "ic" }, e.icon ? h(Icon, { name: e.icon, size: 14 }) : null), h("span", null, e.text))))));
}

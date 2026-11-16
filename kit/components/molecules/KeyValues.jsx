import React from "react";

/* Facts as label and value, the label muted on the left, the value on the right. A row may carry an
   icon before its label; `tone` tints those icons (accent for the pitch, info for the weather), and
   `align="left"` puts values against their labels for prose-like values. */
export function KeyValues({ items = [], tone, align, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("dl", Object.assign({ className: "cm-kv" + (tone ? " " + tone : "") + (align === "left" ? " left" : ""), style }, rest),
    items.map((it, i) => [
      h("dt", { key: "k" + i }, it.icon ? (typeof it.icon === "string" ? h(Icon, { name: it.icon, size: 14 }) : it.icon) : null, it.key),
      h("dd", { key: "v" + i }, it.value)]));
}

import React from "react";

/* Facts with an icon each, label above value: a plan's new-ball pair, first change, field and player
   plans. Larger and more spaced than KeyValues, for a panel that is read once.
   `variant="rail"` sets each fact on one line in two columns instead, the icon and label in the secondary
   ink at the left (128px) and the value in the primary at the right, all at the caption size: the innings
   break's match situation (19), a rail's short list read down its values. */
export function FactList({ items = [], variant = "stack", style, ...rest }) {
  const h = React.createElement;
  const { Icon, Text } = window.CricketManagerDesignSystem_9ca33b;
  const glyph = (it, size) => it.icon ? (typeof it.icon === "string" ? h(Icon, { name: it.icon, size }) : it.icon) : null;
  if (variant === "rail") {
    return h("div", Object.assign({ className: "cm-factlist rail", style }, rest), items.map((it, i) => h("div", { key: i, className: "it" },
      h("span", { className: "k" }, glyph(it, 14), h(Text, { role: "caption", tone: "secondary" }, it.label)),
      h(Text, { role: "caption", tone: "primary" }, it.value))));
  }
  return h("div", Object.assign({ className: "cm-factlist", style }, rest), items.map((it, i) => h("div", { key: i, className: "it" },
    h("span", { className: "ic" }, glyph(it, 16)),
    h("span", null, h("small", null, it.label), h("b", null, it.value)))));
}

import React from "react";

/* Facts as label and value, the label muted on the left, the value on the right. A row may carry an
   icon before its label; `tone` tints those icons (accent for the pitch, info for the weather), and
   `align="left"` puts values against their labels for prose-like values.

   Motion: a value that changes (a figure, a word) is drawn new at once and flashes in the accent, fading back over
   --duration-linger, the score's flash in the office's register. A value that is a part rather than text never flashes.
   A fact that arrives (Hawk-Eye's, as the replay reaches its phase) fades in over --duration-fast. */
function Value({ value, fresh }) {
  const h = React.createElement;
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const plain = typeof value === "string" || typeof value === "number";
  const n = Motion.useChanged(plain ? value : null);
  return h("dd", { className: fresh ? "cm-kv-in" : n ? "cm-flash-" + (n % 2) : undefined }, value);
}

export function KeyValues({ items = [], tone, align, style, ...rest }) {
  const h = React.createElement;
  const { Icon, Motion } = window.CricketManagerDesignSystem_9ca33b;
  const keys = items.map((it, i) => (typeof it.key === "string" ? it.key : "k" + i));
  const arrived = Motion.useArrivals(keys);
  return h("dl", Object.assign({ className: "cm-kv" + (tone ? " " + tone : "") + (align === "left" ? " left" : ""), style }, rest),
    items.map((it, i) => [
      h("dt", { key: "k" + i, className: arrived(keys[i]) ? "cm-kv-in" : undefined }, it.icon ? (typeof it.icon === "string" ? h(Icon, { name: it.icon, size: 14 }) : it.icon) : null, it.key),
      h(Value, { key: "v" + i, value: it.value, fresh: arrived(keys[i]) })]));
}

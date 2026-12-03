import React from "react";

/* Choose one of a few options by its picture: each card carries a small drawing of what you get (the field
   a captain would set) above its name and one fact. Each card is the bordered Button atom; the chosen one
   carries the shared selection, outlined and tinted in the accent.
   Keyboard (the radio group pattern): one tab stop, on the chosen card; the arrow keys (any of the four) move to the next
   or previous card and choose it, going round at the ends; Home and End choose the first and last. */
export function PictureChoice({ options = [], value, onChange, label = "Choice", style, ...rest }) {
  const h = React.createElement;
  const { Button, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="radio"]', orientation: "both", wrap: true, follow: true }, rest);
  return h("div", Object.assign({ className: "cm-picchoice", role: "radiogroup", "aria-label": label, style }, rest, nav),
    options.map((o) => h(Button, { key: o.value, role: "radio", "aria-checked": o.value === value ? "true" : "false", selected: o.value === value,
      className: "it", onClick: onChange ? () => onChange(o.value) : undefined }, o.picture || null, h("b", null, o.label), o.sub ? h("small", null, o.sub) : null)));
}

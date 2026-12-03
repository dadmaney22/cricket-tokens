import React from "react";

/* A square icon action: reorder a row, replay a ball, the − and + of a stepper. Always labelled: the
   label is its accessible name and its tooltip, because an icon never carries meaning alone.

   quiet has no outline until hovered (an action inside a row, and the − and + of every stepper and
   slider, as the boards draw them: the user's decision, 2026-10-30); bordered keeps its outline (the
   header band's history arrows). regular is
   --icon-button-size, small --icon-button-size-small. `active` is the selected state (a toggled view),
   drawn as the shared selection fill.

   `icon` is an Icon name; children are still read for a part that passes a glyph of its own. `className`
   is the composing part's hook for placing it (a close at the end of a row), never for its look. */
export function IconButton({ icon, label, variant = "quiet", size = "regular", active, disabled, children, className, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const cls = "cm-iconbtn cm-st " + (variant === "bordered" ? "bordered" : "quiet") + (size === "small" ? " sm" : "") + (active ? " sel" : "")
    + (className ? " " + className : "");
  return h("button", Object.assign({ type: "button", className: cls, "aria-label": label, title: label, "aria-pressed": active === undefined ? undefined : !!active, disabled, style }, rest),
    icon ? h(Icon, { name: icon, size: size === "small" ? "caret" : "small" }) : children);
}
IconButton.variants = ["quiet", "bordered"];
IconButton.sizes = ["small", "regular"];

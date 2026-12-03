import React from "react";

/* THE DOCK: the buttons down the left of Sit back, each an icon over a word, on glass. One rail is open at a time:
   pressing a button opens its rail, and pressing the open one closes it (`onChange` is given the id, or null).
   Each is a quiet Button with `selected`, so the open one is drawn with the system's selection fill, a neutral
   highlight and not the accent (the user's call: the accent fill "looked AI-made"), and says aria-pressed. The words
   are sentence case and primary ink, never muted: muted text on glass fails contrast over the lighter parts of the
   scene (the design review's R2). */
export function Dock({ items = [], value = null, onChange, label = "Panels", style, ...rest }) {
  const h = React.createElement;
  const { Button, Surface } = window.CricketManagerDesignSystem_9ca33b;
  return h(Surface, Object.assign({ variant: "glass", as: "nav", className: "cm-dock", "aria-label": label, style }, rest),
    items.map((item) => h(Button, { key: item.id, variant: "quiet", size: "small", icon: item.icon, selected: value === item.id, className: "dk-item", onClick: () => onChange && onChange(value === item.id ? null : item.id) }, item.label)));
}

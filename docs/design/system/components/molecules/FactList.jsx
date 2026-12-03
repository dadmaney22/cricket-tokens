import React from "react";

/* Facts with an icon each, label above value: a plan's new-ball pair, first change, field and player
   plans. Larger and more spaced than KeyValues, for a panel that is read once.
   `variant="rail"` sets each fact on one line in two columns instead, the icon and label in the secondary
   ink at the left (128px) and the value in the primary at the right, all at the caption size: the innings
   break's match situation (19), a rail's short list read down its values.
   An item's `badge` ("newBall1", "newBall2") takes the icon's place with the team sheet's opening-bowler mark, the ball
   with a small 1 or 2, as PlayerName draws it (review item 29: the break's plan names its opening bowlers so). The badge
   is named for a screen reader ("Opens the bowling", "Second new-ball bowler"). */
const FACT_BADGES = { newBall1: ["1", "Opens the bowling"], newBall2: ["2", "Second new-ball bowler"] };
export function FactList({ items = [], variant = "stack", style, ...rest }) {
  const h = React.createElement;
  const { Icon, Text } = window.CricketManagerDesignSystem_9ca33b;
  const glyph = (it, size) => FACT_BADGES[it.badge]
    ? h("span", { className: "nb", role: "img", "aria-label": FACT_BADGES[it.badge][1] }, h(Icon, { name: "ball", size }), h("sub", null, FACT_BADGES[it.badge][0]))
    : it.icon ? (typeof it.icon === "string" ? h(Icon, { name: it.icon, size }) : it.icon) : null;
  if (variant === "rail") {
    return h("div", Object.assign({ className: "cm-factlist rail", style }, rest), items.map((it, i) => h("div", { key: i, className: "it" },
      h("span", { className: "k" }, glyph(it, 14), h(Text, { role: "caption", tone: "secondary" }, it.label)),
      h(Text, { role: "caption", tone: "primary" }, it.value))));
  }
  return h("div", Object.assign({ className: "cm-factlist", style }, rest), items.map((it, i) => h("div", { key: i, className: "it" },
    h("span", { className: "ic" }, glyph(it, 16)),
    h("span", null, h("small", null, it.label), h("b", null, it.value)))));
}

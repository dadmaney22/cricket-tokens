import React from "react";

/* The best of an innings, featured (review item 28, the end of an innings, option 2; item 29, the innings break): one
   raised row with the player's avatar, his name in 600, one supporting fact in the caption size ("Strike rate 202.63",
   "2 overs, economy 10.00"), and his figure at the right in the display face ("77" with `sub` "(38)" after it in the
   secondary ink; "2-20"). The next best follow it as a PerformerList.

   Two sizes, one part in two places: `size="card"` on a moment card (the card avatar, the figure at the figure size)
   and `size="row"` in a Panel on the break page (the row avatar, the figure at the title size). */
export function FeaturedPerformer({ name, fact, figure, sub, size = "card", style, ...rest }) {
  const h = React.createElement;
  const { PlayerAvatar, Text } = window.CricketManagerDesignSystem_9ca33b;
  return h("div", Object.assign({ className: "cm-featured " + (size === "row" ? "row" : "card"), style }, rest),
    h(PlayerAvatar, { name, size: size === "row" ? "row" : "card" }),
    h("div", { className: "nm" },
      h(Text, { role: "body", tone: "primary", className: "who" }, name),
      fact ? h(Text, { role: "caption", tone: "secondary" }, fact) : null),
    h("div", { className: "fg" }, figure, sub ? h("span", { className: "sb" }, " ", sub) : null));
}
FeaturedPerformer.sizes = ["card", "row"];

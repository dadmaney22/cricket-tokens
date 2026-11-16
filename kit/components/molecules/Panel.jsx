import React from "react";

/* A card with a header: a Barlow Condensed 700 title at 19px and, on the right, an aside (a link or a
   Segmented). `asking` colours the title mint, for the one panel that is waiting on the player.
   `flush` removes body padding for tables that run to the edge. `icon` leads the title and `trail`
   follows it (an Icon name, with `iconLabel` and `trailLabel` its words, or a node): a pairing's head
   is the bowler's role icon, "Shaheen Shah Afridi to Joe Root", then the batter's (board 10d). */
export function Panel({ title, aside, children, asking, padded = true, flush, icon, iconLabel, trail, trailLabel, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const mark = (m, label) => m ? (typeof m === "string" ? h(Icon, { name: m, label, className: "ic" }) : m) : null;
  return h("section", Object.assign({ className: "cm-card", style }, rest),
    (title || aside) ? h("div", { className: "cm-ch" },
      h("h2", { className: icon || trail ? "marked" : undefined, style: asking ? { color: "var(--accent)" } : undefined }, mark(icon, iconLabel), title, mark(trail, trailLabel)),
      aside) : null,
    h("div", { style: { padding: flush || !padded ? 0 : "0 var(--pad-card) var(--pad-card)" } }, children));
}

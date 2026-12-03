import React from "react";

/* A Surface card with a header: a Barlow Condensed 700 title at 19px and, on the right, an aside (a link or a
   Segmented). `asking` colours the title mint, for the one panel that is waiting on the player.
   `flush` removes body padding for tables that run to the edge. `icon` leads the title and `trail`
   follows it (an Icon name, with `iconLabel` and `trailLabel` its words, or a node): a pairing's head
   is the bowler's role icon, "Shaheen Shah Afridi to Joe Root", then the batter's (board 10d).

   `fill` (X-35, 2026-11-22) is for a panel that takes the height its container gives it: the header stays put and
   the body scrolls inside the card. The body is then a keyboard stop, a region named by the title (or `bodyLabel`),
   because a scrolling area nobody can focus cannot be scrolled without a mouse. `wrapTitle` lets a long title take
   a second line rather than trim: a ball's own heading, "Hawk-Eye · 51.6 · Bashir to Masood", in a narrow column. */
export function Panel({ title, aside, children, asking, padded = true, flush, fill, wrapTitle, bodyLabel, icon, iconLabel, trail, trailLabel, className, style, ...rest }) {
  const h = React.createElement;
  const { Icon, Surface } = window.CricketManagerDesignSystem_9ca33b;
  const mark = (m, label) => m ? (typeof m === "string" ? h(Icon, { name: m, label, className: "ic" }) : m) : null;
  const head = [icon || trail ? "marked" : "", wrapTitle ? "wrap" : ""].filter(Boolean).join(" ") || undefined;
  const pad = { padding: flush || !padded ? 0 : "0 var(--pad-card) var(--pad-card)" };
  const name = bodyLabel || (typeof title === "string" ? title : undefined);
  return h(Surface, Object.assign({ as: "section", variant: "card", className: [fill ? "cm-fill" : "", className || ""].filter(Boolean).join(" ") || undefined, style }, rest),
    (title || aside) ? h("div", { className: "cm-ch" },
      h("h2", { className: head, style: asking ? { color: "var(--accent)" } : undefined }, mark(icon, iconLabel), title, mark(trail, trailLabel)),
      aside) : null,
    fill ? h("div", { className: "body", tabIndex: 0, role: "region", "aria-label": name, style: pad }, children) : h("div", { style: pad }, children));
}

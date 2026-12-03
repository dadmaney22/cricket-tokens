import React from "react";

/* A small bordered block for one figure or one small chart: player stats' tiles, post-match's innings
   summaries. A title (and an aside on the right), then its content. Given `score`, it is an innings tile:
   the score large, its caption, then label-value lines. Its ground is the Surface atom: `outline` (an edge,
   no fill) for the plain tile, `card` for the innings tile. */
export function Tile({ title, aside, score, caption, lines, children, style, ...rest }) {
  const h = React.createElement;
  const Surface = window.CricketManagerDesignSystem_9ca33b.Surface;
  if (score != null) return h(Surface, Object.assign({ variant: "card", className: "cm-tile inn", style }, rest),
    h("div", { className: "hd" }, h("b", null, score), caption ? h("span", null, caption) : null),
    lines ? h("div", { className: "ln" }, lines.map((l, i) => [h("span", { key: "k" + i }, l.label), h("b", { key: "v" + i }, l.value)])) : null, children);
  return h(Surface, Object.assign({ variant: "outline", className: "cm-tile", style }, rest),
    title || aside ? h("div", { className: "t" }, title ? h("h4", null, title) : null, aside ? h("span", { className: "cm-text caption" }, aside) : null) : null,
    children);
}

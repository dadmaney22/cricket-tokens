import React from "react";

/* A small bordered panel for one figure or one small chart: player stats' tiles, post-match's innings
   summaries. A title (and an aside on the right), then its content. Given `score`, it is an innings tile:
   the score large, its caption, then label-value lines. */
export function Tile({ title, aside, score, caption, lines, children, style, ...rest }) {
  const h = React.createElement;
  if (score != null) return h("div", Object.assign({ className: "cm-tile inn", style }, rest),
    h("div", { className: "hd" }, h("b", null, score), caption ? h("span", null, caption) : null),
    lines ? h("div", { className: "ln" }, lines.map((l, i) => [h("span", { key: "k" + i }, l.label), h("b", { key: "v" + i }, l.value)])) : null, children);
  return h("div", Object.assign({ className: "cm-tile", style }, rest),
    title || aside ? h("div", { className: "t" }, title ? h("h4", null, title) : null, aside ? h("span", { className: "cm-text caption" }, aside) : null) : null,
    children);
}

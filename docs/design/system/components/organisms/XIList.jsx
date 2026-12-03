import React from "react";

/* A side's eleven in batting order, with the captain, the keeper and the 12th man marked. On the toss.
   Motion: a player is followed by `id` (else his name), so when the order changes each row glides to its new place over
   --duration-move (Motion.useFlip); under reduced motion the rows are drawn in their new places. */
export function XIList({ code, name, players = [], style, ...rest }) {
  const h = React.createElement;
  const { Roundel, Motion } = window.CricketManagerDesignSystem_9ca33b;
  const list = React.useRef(null);
  Motion.useFlip(list, "li[data-key]");
  /* Two men of one name in an eleven stay two rows: the second is told apart by his count. */
  const seen = {};
  const keyOf = (p, i) => {
    if (p.id != null) return String(p.id);
    if (!p.name) return String(i);
    seen[p.name] = (seen[p.name] || 0) + 1;
    return seen[p.name] > 1 ? p.name + ":" + seen[p.name] : p.name;
  };
  const keys = players.map(keyOf);
  return h("section", Object.assign({ className: "cm-xilist", "aria-label": name + " eleven", style }, rest),
    h("div", { className: "hd" }, code ? h(Roundel, { code }) : null, h("b", null, name)),
    h("ol", { ref: list }, players.map((p, i) => h("li", { key: keys[i], "data-key": keys[i], className: p.tag === "12th" ? "twelfth" : "" },
      h("span", { className: "n" }, p.tag === "12th" ? "12" : i + 1), h("span", null, p.name),
      p.tag && p.tag !== "12th" ? h("small", null, p.tag) : null))));
}

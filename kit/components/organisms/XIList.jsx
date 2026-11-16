import React from "react";

/* A side's eleven in batting order, with the captain, the keeper and the 12th man marked. On the toss. */
export function XIList({ code, name, players = [], style, ...rest }) {
  const h = React.createElement;
  const Roundel = window.CricketManagerDesignSystem_9ca33b.Roundel;
  return h("section", Object.assign({ className: "cm-xilist", "aria-label": name + " eleven", style }, rest),
    h("div", { className: "hd" }, code ? h(Roundel, { code }) : null, h("b", null, name)),
    h("ol", null, players.map((p, i) => h("li", { key: i, className: p.tag === "12th" ? "twelfth" : "" },
      h("span", { className: "n" }, p.tag === "12th" ? "12" : i + 1), h("span", null, p.name),
      p.tag && p.tag !== "12th" ? h("small", null, p.tag) : null))));
}

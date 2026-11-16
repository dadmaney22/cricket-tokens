import React from "react";

/* A row of checks before something starts: each area ready, or what needs fixing with a way straight there.
   Ready is a tick in mint, not a word alone; a problem is a triangle on a faint warning fill. */
export function CheckStrip({ title = "Before the toss", items = [], style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const bad = items.filter((x) => !x.ok).length;
  return h("section", Object.assign({ className: "cm-checks", style }, rest),
    h("div", { className: "hd" }, h("h2", null, title),
      bad ? h("span", { className: "st warn" }, h(Icon, { name: "alert", size: 13 }), bad + " to fix") : h("span", { className: "st ok" }, h(Icon, { name: "check", size: 13 }), "Ready")),
    h("div", { className: "row" }, items.map((x, i) => h("div", { key: i, className: "it" + (x.ok ? "" : " warn") },
      h("span", { className: "ic" }, h(Icon, { name: x.ok ? "check" : "alert", size: 13 })),
      h("span", null, h("b", null, x.area), h("small", null, x.text)),
      x.action || null))));
}

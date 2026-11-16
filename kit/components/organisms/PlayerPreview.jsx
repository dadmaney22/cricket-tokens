import React from "react";

/* A player on hover: who he is, a few record figures, his recent form, and the analyst's opinion as
   ranges (never points), with where the opinion came from. The way into his profile, not a copy of it. */
export function PlayerPreview({ initials, name, sub, stars, figures = [], facts = [], report = [], notes = [], source, actions, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("div", Object.assign({ className: "cm-preview", role: "dialog", "aria-label": name + ", preview", style }, rest),
    h("div", { className: "hd" }, h("span", { className: "ph" }, initials), h("span", { className: "who" }, h("b", null, name), sub ? h("small", null, sub) : null), stars || null),
    h("div", { className: "bd" },
      figures.length ? h("div", { className: "figs" }, figures.map((f, i) => h("div", { key: i }, h("span", { className: "cm-mlab" }, f.label), h("b", null, f.value)))) : null,
      facts.length ? h("dl", { className: "facts" }, facts.map(([k, v], i) => [h("dt", { key: "k" + i }, k), h("dd", { key: "v" + i }, v)])) : null,
      report.length ? h("div", { className: "rep" }, h("span", { className: "cm-mlab" }, "Analyst report"),
        report.map((r, i) => h("div", { key: i, className: "cm-at" + (r.key ? " key" : "") }, h("span", null, r.label), h("b", { className: "rg v" + (r.tone || 3) }, r.value)))) : null,
      notes.map((n, i) => h("span", { key: "n" + i, className: "note " + (n.tone === "warn" ? "warn" : "ok") }, h(Icon, { name: n.tone === "warn" ? "alert" : "check", size: 13 }), n.text)),
      source ? h("span", { className: "src" }, source) : null),
    actions ? h("div", { className: "ft" }, actions) : null);
}

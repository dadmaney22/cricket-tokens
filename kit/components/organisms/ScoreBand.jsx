import React from "react";

/* The band across the top of a match: the batting side (roundel, score, overs, a line of state), the
   other side's total, then the over. The batting side's colour washes in from the left as one gradient.
   Everything after the score sits on the score's baseline. On Live the innings figures live in At the
   crease, so `stats` is left empty; a finished match passes `figures` (a FigureLine) and a `tag`. */
export function ScoreBand({ team = { code: "ENG" }, score, overs, line, versus, stats = [], figures, tag, over, style, ...rest }) {
  const h = React.createElement;
  const ns = window.CricketManagerDesignSystem_9ca33b;
  const Roundel = ns.Roundel, Pip = ns.Pip, FigureLine = ns.FigureLine;
  return h("section", Object.assign({ className: "cm-sband", style: Object.assign({ "--team-color": "var(--team-" + String(team.code).toLowerCase() + ")" }, style) }, rest),
    h("div", { className: "bt" }, h(Roundel, { code: team.code, large: true }),
      h("div", null, h("div", { style: { display: "flex", gap: 10, alignItems: "baseline" } }, h("span", { className: "sc" }, score), h("span", { className: "ov" }, overs)),
        h("div", { className: "ln" }, line))),
    versus ? h("div", { className: "vsn" }, h(Roundel, { code: versus.code }), versus.name, " ", h("b", null, versus.score)) : h("span", null),
    stats.length ? h("div", { className: "stl" }, stats.map((s, i) => h("div", { className: "stc", key: i }, h("span", { className: "cm-mlab" }, s.label), h("b", null, s.value)))) : null,
    figures && figures.length ? h("div", { className: "figs" }, h(FigureLine, { items: figures })) : null,
    tag || null,
    over ? h("div", { className: "lov" }, h("span", { className: "cm-mlab" }, over.label),
      h("div", { className: "over" }, over.balls.map((b, i) => h(Pip, { key: i, outcome: b.outcome }, b.label)))) : null);
}

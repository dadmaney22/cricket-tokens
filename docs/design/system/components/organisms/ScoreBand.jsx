import React from "react";

/* The band across the top of a match: the batting side (roundel, score, overs, a line of state), the
   other side's total, then the over. The batting side's colour washes in from the left as one gradient.
   Everything after the score sits on the score's baseline. On Live the innings figures live in At the
   crease, so `stats` is left empty; a finished match passes `figures` (a FigureLine) and a `tag`.

   MOTION, match day's register (docs/pm/motion-direction.md). The score SNAPS to its new figure the moment the record
   has it, set in the accent (runs) or the negative (a wicket) and fading back to the text over --duration-linger; it
   never counts or rolls, so the true figure is never held back. A boundary or a wicket also sends a wash of its colour
   across the band, left to right, fading as it goes. What happened is read from the over's last pip (`over.balls`), the
   engine's own outcome, never worked out from the score. The other band figures flash the same way when they change,
   and a new ball's pip arrives in the over. Every time is multiplied by --motion-scale, and while the match is simulated
   quickly the sweep is dropped. Reduced motion: the new figures in place, no flash, no sweep.

   GLASS (Sit back, docs/pm/sit-back-spec.md 7.2): `variant="glass"` is the band over the scene. It has no solid ground
   and no team wash of its own (the glass it sits on shows through), no versus column, This over centred against the
   score block with its label left-aligned, and pips that wrap to a second line and never shrink when an over has
   wides or no-balls in it. `crease` is a slot at its right for the three CreaseCards. */
export function ScoreBand({ team = { code: "ENG" }, score, overs, line, versus, stats = [], figures, tag, over, variant, crease, style, ...rest }) {
  const h = React.createElement;
  const ns = window.CricketManagerDesignSystem_9ca33b;
  const Roundel = ns.Roundel, Pip = ns.Pip, FigureLine = ns.FigureLine, Motion = ns.Motion;
  const balls = over && over.balls ? over.balls : [];
  const last = balls.length ? balls[balls.length - 1].outcome : null;
  const moved = Motion.useChanged(typeof score === "string" || typeof score === "number" ? score : null);
  const kind = last === "wicket" ? "wkt" : last === "boundary" ? "bnd" : "run";
  const flash = moved ? " cm-sflash-" + (kind === "wkt" ? "n" : "a") + (moved % 2) : "";
  const sweep = moved && kind !== "run" ? " cm-sweep-" + kind + (moved % 2) : "";
  const pipKeys = balls.map((b, i) => (over.label || "") + ":" + i);
  const arrived = Motion.useArrivals(pipKeys);
  return h("section", Object.assign({ className: "cm-sband" + (variant === "glass" ? " glass" : "") + sweep, style: Object.assign({ "--team-color": "var(--team-" + String(team.code).toLowerCase() + ")" }, style) }, rest),
    h("div", { className: "bt" }, h(Roundel, { code: team.code, large: true }),
      h("div", null, h("div", { style: { display: "flex", gap: 10, alignItems: "baseline" } }, h("span", { className: "sc" + flash }, score), h("span", { className: "ov" }, overs)),
        h("div", { className: "ln" }, line))),
    versus ? h("div", { className: "vsn" }, h(Roundel, { code: versus.code }), versus.name, " ", h("b", null, versus.score)) : variant === "glass" ? null : h("span", null),
    stats.length ? h("div", { className: "stl" }, stats.map((s, i) => h(BandFigure, { key: i, label: s.label, value: s.value }))) : null,
    figures && figures.length ? h("div", { className: "figs" }, h(FigureLine, { items: figures })) : null,
    tag || null,
    over ? h("div", { className: "lov" }, h("span", { className: "cm-mlab" }, over.label),
      h("div", { className: "over" }, balls.map((b, i) => h(Pip, { key: i, outcome: b.outcome, className: arrived(pipKeys[i]) ? "cm-arrive" : undefined }, b.label)))) : null,
    crease ? h("div", { className: "crs" }, crease) : null);
}

/* One of the band's other figures: drawn new at once and flashed in the accent when it changes. */
function BandFigure({ label, value }) {
  const h = React.createElement;
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const n = Motion.useChanged(typeof value === "string" || typeof value === "number" ? value : null);
  return h("div", { className: "stc" }, h("span", { className: "cm-mlab" }, label), h("b", { className: n ? "cm-sflash-a" + (n % 2) : undefined }, value));
}

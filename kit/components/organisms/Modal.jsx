import React from "react";

/* Match day's modal: the result (boards 22, 22b), the moments (a wicket, a milestone, a record, a drop, a
   session's end, the innings' end, stumps) and the questions play waits on (who bowls, who goes in next, the
   new ball). A scrim over the screen and a centred panel: the head, the body, and the actions in a raised foot.
   A modal is for an outcome the manager must see before going on, or a question the simulation is blocked on;
   anything that can wait is a Banner or a line in the feed.

   The head: `eyebrow` is the Text atom's label above it ("Result"; the result only, never a moment);
   `roundel` is a side's code, drawn as the large Roundel before the title (the result's winner); `title` is
   the outcome in the display face, a dismissal as the scorecard writes it with runs (balls): "Duckett b
   Shaheen 38 (61)"; `sub` the line under it. `score` puts the score in the head, right of the title behind a
   rule, in the score band's type: { code, value, overs, note } ("PAK", "156/4", "47.6 ov", "Trail by 89").
   Every moment card and question carries it, so the score is always in one place.

   The rows are the result's only: { icon, label, value, aside, figure, sub }, the Icon atom at the start, the
   label as the Text atom's label over the value in 600, and an aside at the end. A moment card or a question
   has no rows: its body (`children`) is the parts a scorecard or a broadcast uses, HawkEye with its caption,
   a one-row DataTable, SpellFigures, a Partnerships row, a FigureLine, a DataTable's caption.

   The foot is a raised band under the body, holding the actions: on a question the suggested answer is the
   primary and names its man ("Send in Mohammad Rizwan"); on an outcome, Continue or Close.

   (Phase G2, 2026-10-29: the head's eyebrow and roundel, the rows' icon and aside. P2-08, 2026-11-02: `score`,
   and the moment cards and questions, with no rows.) */
export function Modal({ eyebrow, roundel, title, sub, score, rows, children, actions, onClose, width = 460, style, ...rest }) {
  const h = React.createElement;
  const { Icon, Roundel, Text } = window.CricketManagerDesignSystem_9ca33b;
  const heading = h("h2", null, title);
  const words = [
    eyebrow ? h(Text, { key: "e", role: "label" }, eyebrow) : null,
    roundel ? h("div", { key: "h", className: "hd" }, h(Roundel, { code: roundel, size: "large" }), heading) : h(React.Fragment, { key: "h" }, heading),
    sub ? h("span", { key: "s", className: "dt" }, sub) : null];
  return h("div", { className: "cm-modalwrap" },
    h("div", { className: "cm-scrim", onClick: onClose }),
    h("div", Object.assign({ className: "cm-modal", role: "dialog", "aria-modal": "true", "aria-label": typeof title === "string" ? title : undefined, style: Object.assign({ width }, style) }, rest),
      score
        ? h("div", { className: "top mhead" },
            h("div", { className: "tt" }, words),
            h("div", { className: "mscore", "aria-label": score.value + ", " + score.overs + (score.note ? ", " + score.note : "") },
              h("div", { className: "s" }, score.code ? h(Roundel, { code: score.code }) : null, h("b", null, score.value)),
              score.overs ? h("span", { className: "ov" }, score.overs) : null,
              score.note ? h("small", null, score.note) : null))
        : h("div", { className: "top" }, words),
      rows && rows.length ? h("div", { className: "rows" }, rows.map((r, i) => h("div", { key: i, className: "row" },
        h("span", { className: "ic" }, r.icon ? h(Icon, { name: r.icon }) : null),
        h("span", { className: "lv" },
          r.label ? h(Text, { role: "label", as: "small" }, r.label) : null,
          h("b", null, r.value),
          r.sub ? h(Text, { role: "caption", as: "small" }, r.sub) : null),
        r.aside == null ? h("span", null)
          : r.figure ? h("b", { className: "as fig" }, r.aside)
          : h(Text, { role: "small", tone: "secondary", className: "as" }, r.aside)))) : null,
      children ? h("div", { className: "mbody" + (score ? " ruled" : "") }, children) : null,
      actions ? h("div", { className: "ft" }, actions) : null));
}

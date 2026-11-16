import React from "react";

/* The balls of an over (or of a match), newest first: the over and ball, a Pip, and the commentary line.
   Each row is the Button atom's row, which selects the ball for Hawk-Eye; the selected row is a row's
   selection (the key fill, with no edge bar). A wicket keeps its own tint, a fact about the ball rather than
   a state of the row. A summary row closes an over. The balls are data and the feed owns the one
   selection, so it is a bound list: a listbox, each ball the row's option form (aria-selected).

   Two more kinds of entry sit in the feed in order with the balls (P2-08, 2026-11-02), neither selectable:

   An `event` is something that happened between balls: { over, event: { icon, title, text } }, the Icon atom
   in the pip's place, the title in 600 and one fact after it, on the raised step: "Bowling change · Chris
   Woakes, Pavilion End", "Field change", "New ball", "New batter", "Declared", and the situation alerts
   ("One for five", "Hat-trick ball") that the ScoreBand's tag also carries.

   A `matchup` is a face-off under the event that made it (a bowling change, a new batter): { matchup: {
   bowler, batter, figures, label, note } }. `bowler` and `batter` are { name, initials, team, line }: two
   PlayerCard heads facing each other, each its initials in the PlayerCard's ring and its side's wash from
   its own edge, the name in the display face and one line of facts ("Right arm · Fast-medium · 8-2-21-2").
   `figures` are PlayerCard's figure strip, [{ label, value }], one figure a cell: this match between the two.
   `label` names what the figures are ("This match"); `note` is the line beside it, the batter's approach or
   the plan against him, as a PlanSource. */
export function BallFeed({ balls = [], value, onSelect, style, ...rest }) {
  const h = React.createElement;
  const { Button, Pip, Icon, Text } = window.CricketManagerDesignSystem_9ca33b;
  const head = (p, end) => h("div", { className: "p" + (end ? " r" : ""), style: { "--team-color": "var(--team-" + String(p.team || "pak").toLowerCase() + ")" } },
    end ? null : h("span", { className: "cm-ph" }, p.initials),
    h("div", { style: { minWidth: 0 } }, h("div", { className: "n" }, p.name), p.line ? h("div", { className: "s" }, p.line) : null),
    end ? h("span", { className: "cm-ph" }, p.initials) : null);
  return h("div", Object.assign({ className: "cm-feed", role: "listbox", "aria-label": "Balls", style }, rest),
    balls.map((b, i) => b.summary
      ? h("div", { key: i, className: "sum" }, b.summary)
      : b.event
      ? h("div", { key: i, className: "ev" }, h("span", { className: "o" }, b.over), h(Icon, { name: b.event.icon || "dots", size: 14 }),
          h("span", null, h("b", null, b.event.title), b.event.text ? " · " + b.event.text : null))
      : b.matchup
      ? h("div", { key: i, className: "cm-faceoff", role: "group", "aria-label": b.matchup.bowler.name + " against " + b.matchup.batter.name + (b.matchup.label ? ", " + b.matchup.label : "") },
          h("div", { className: "hd" }, head(b.matchup.bowler, false), h("span", { className: "v" }, "v"), head(b.matchup.batter, true)),
          b.matchup.figures && b.matchup.figures.length ? h("div", { className: "cm-figs" }, b.matchup.figures.map((f, k) =>
            h("div", { key: k }, h("span", { className: "cm-mlab" }, f.label), h("b", null, f.value)))) : null,
          b.matchup.label || b.matchup.note ? h("div", { className: "ft" }, b.matchup.label ? h(Text, { role: "label", tone: "muted" }, b.matchup.label) : h("span"), b.matchup.note || null) : null)
      : h(Button, { key: i, variant: "row", option: true, className: "b" + (b.outcome === "wicket" ? " wk" : ""), selected: b.id === value,
          onClick: onSelect ? () => onSelect(b.id) : undefined },
          h("span", { className: "o" }, b.over), h(Pip, { outcome: b.outcome || "dot", small: true }, b.label), h("span", null, b.text))));
}

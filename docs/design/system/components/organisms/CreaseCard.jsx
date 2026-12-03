import React from "react";

/* THE CREASE CARD: one of the three on Sit back's score band, the striker, the non-striker or the bowler (the user's
   board, the band's player cards; docs/pm/sit-back-spec.md 7.2). A team-tinted card: the avatar (initials in the team
   colour: the game has no portraits), the name with its mark, the figure, a sub-label; and, while the band is open, two
   gauges and a row of small figures. Folded, the gauges and the figures are put away.

   THE MARKS DIFFER BY SHAPE, not only colour (the review's F10): the striker's is the filled Dot, the non-striker's the
   hollow ring; the bowler has none.

   THE NAME IS THE BUTTON. Pressing it opens the man in the Players rail (`onOpen`). It is a row Button, so it is
   focusable; its name is what it shows (the name and the figure), and the whole card in words is its description
   (`says`: "Root, your batter, on strike, 93 not out from 162 balls"), because a name that does not hold the visible
   words fails a speech user who says what he sees (axe, label-content-name-mismatch, found in the browser run). A long name
   shortens with an ellipsis and keeps its mark; the full name is the button's title.

   Every figure arrives finished: the part prints, it counts nothing. Text on the card is primary or secondary ink,
   never muted, because the card is glass over the scene. */
export function CreaseCard({ name, initials, team, mark, figure, sub, gauges = [], stats = [], folded, yours, says, onOpen, style, ...rest }) {
  const h = React.createElement;
  const { Button, Dot, PlayerAvatar, SegmentGauge } = window.CricketManagerDesignSystem_9ca33b;
  const id = "cm-crease-" + React.useId().replace(/[^A-Za-z0-9_-]/g, "");
  const tint = team ? { "--team-color": "var(--team-" + String(team).toLowerCase() + ")" } : null;
  return h("div", Object.assign({ className: "cm-crease" + (folded ? " folded" : "") + (yours ? " yours" : ""), style: Object.assign({}, tint, style) }, rest),
    h(Button, { variant: "row", block: true, className: "cr-head", onClick: onOpen, "aria-describedby": says ? id : undefined, title: name },
      h(PlayerAvatar, { name: name, initials: initials, size: "row" }),
      h("span", { className: "cr-name" }, h("span", { className: "nm" }, name), mark ? h(Dot, { kind: mark === "striker" ? "on-strike" : "non-striker" }) : null),
      h("span", { className: "cr-fig" }, figure)),
    says ? h("span", { id: id, className: "cm-sr" }, says) : null,
    sub ? h("div", { className: "cr-sub" }, sub) : null,
    !folded && gauges.length ? h("div", { className: "cr-gauges" }, gauges.map((g, i) => h(SegmentGauge, { key: i, label: g.label, value: g.value, tone: g.tone, word: g.word, micro: true }))) : null,
    !folded && stats.length ? h("dl", { className: "cr-stats" }, stats.map((s, i) => h("div", { key: i }, h("dt", null, s.label), h("dd", null, s.value)))) : null);
}

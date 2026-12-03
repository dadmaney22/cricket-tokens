import React from "react";

/* A knockout drawn as its shape (P2-10, Series, U4, 2026-11-03): the rounds left to right, each tie a box
   with its two sides, its date and its result, and the lines that carry a winner into the next round. A
   list that read "to be decided" three times hid who could meet whom; the bracket shows it.

   A side is either known ({ code, name }: the Roundel and the name) or not yet ({ rule }: an empty dashed
   ring and the rule that will fill it, "Winner of Group A", in the muted ink). It is never "TBD", never
   blank and never hidden: the rule is already in the competition's structure, and the slot fills the moment
   its group or tie is settled.

   A tie that has been played is the Button atom's row (variant row; `selected` when it was the one last
   opened), so it opens its match; one still to come is a plain box, read in its place. The winner's name is
   600 with a tick after it and the result line says how it was settled in words ("South Africa won by 5
   wickets", "Tied; South Africa won the super over", "…, on the reserve day"), so a winner never rests on
   weight or colour alone. The managed side carries the You Tag.

   The box, the round's line, the dashed ring and the connectors are this part's own drawing; the tie's look
   inside it is Button's. The ring and the connectors are in the muted ink, not the border colour, because the
   lines are the bracket's shape and the border colour falls under 3:1 on the panel (1.6). On a selected tie
   (the key fill) the date and the round's name take the secondary ink, because the muted one falls under
   4.5:1 there (3.9 dark), as FeedRow's sender does.
   Sizes: --bracket-tie-width (232) and --bracket-connector-width (32). Wider than its column, it scrolls
   sideways in its own box rather than squeezing a tie.

   For the reader it is a list of rounds, each a list of ties: "Semi-finals, 2 ties", then "Semi-final 1,
   Wednesday 4 March: winner of Group A against runner-up in Group B, to be played". Each tie's name is
   composed from its parts unless `label` gives it; the connectors and the rings are hidden. Built from
   Button, Text, Roundel, Tag and Icon. */
export function Bracket({ rounds = [], label = "Knockout", onOpen, style, ...rest }) {
  const h = React.createElement;
  const { Button, Text, Roundel, Tag, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const said = (s) => (s && s.name ? s.name + (s.you ? ", your side" : "") + (s.won ? ", won" : "") : s && s.rule ? s.rule.charAt(0).toLowerCase() + s.rule.slice(1) : "not known");
  const side = (s, k) => s && s.name
    ? h("span", { key: k, className: "sd" + (s.won ? " won" : "") },
        h(Roundel, { code: s.code, size: "small" }),
        h(Text, { role: "small", tone: s.won || !s.lost ? "primary" : "secondary" }, s.won ? h("b", null, s.name) : s.name),
        s.you ? h(Tag, { tone: "accent" }, "You") : null,
        s.won ? h(Icon, { name: "check", size: "small", className: "tk" }) : null)
    : h("span", { key: k, className: "sd tbc" }, h("span", { className: "ring", "aria-hidden": true }),
        h(Text, { role: "small", tone: "muted" }, (s && s.rule) || "Not known yet"));
  const tie = (t, key) => {
    const quiet = t.selected ? "secondary" : "muted";
    const name = t.label || [t.name, t.date].filter(Boolean).join(", ") + ": " + said(t.sides && t.sides[0]) + " against " +
      said(t.sides && t.sides[1]) + ", " + (t.result || "to be played");
    const body = [
      h("span", { key: "h", className: "hd" }, h(Text, { role: "label", tone: quiet }, t.name), t.date ? h(Text, { role: "caption", tone: quiet }, t.date) : null),
      side(t.sides && t.sides[0], "a"), side(t.sides && t.sides[1], "b"),
      h(Text, { key: "r", role: "caption", tone: t.result ? "secondary" : quiet }, t.result || "to be played")];
    const open = t.onOpen || (onOpen && t.played ? () => onOpen(t) : null);
    return h("div", { key, role: "listitem", className: "slot" },
      h("div", { className: "box" + (t.played ? " played" : "") },
        t.played
          ? h(Button, { variant: "row", className: "tie", selected: t.selected, onClick: open || undefined, "aria-label": name }, body)
          : h("div", { className: "tie", role: "group", "aria-label": name }, body)));
  };
  return h("div", Object.assign({ className: "cm-bracket", role: "list", "aria-label": label, style }, rest),
    h("div", { className: "rds", style: { gridTemplateColumns: "repeat(" + rounds.length + ", var(--bracket-tie-width, 232px))" } },
      rounds.map((r, i) => {
        const n = (r.ties || []).length;
        const pairs = [];
        for (let k = 0; k < n; k += 2) pairs.push((r.ties || []).slice(k, k + 2));
        return h("div", { key: i, role: "listitem", className: "rd" + (i === 0 ? " first" : "") + (i === rounds.length - 1 ? " last" : ""),
          "aria-label": r.name + ", " + n + (n === 1 ? " tie" : " ties") },
          h("div", { className: "rh", "aria-hidden": true }, h(Text, { role: "label" }, r.name), r.note ? h(Text, { role: "caption", tone: "muted" }, r.note) : null),
          h("div", { className: "ties", role: "list" },
            pairs.map((p, k) => h("div", { key: k, role: "presentation", className: "pair" + (p.length === 1 ? " one" : "") },
              p.map((t, j) => tie(t, j))))));
      })));
}

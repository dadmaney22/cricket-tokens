import React from "react";

/* A player as a card: a head with his photo or initials in a team ring, his name, one line or tags, and
   one big figure; then sections the screen puts under it, and a footer. `compact` is the live decision
   column's card at the 720 floor: a 44px photo, a 26px figure, tighter rows and a hairline footer rather
   than a filled band. `onStrike` puts the mint dot before the name. `dim` greys the card's controls while
   it cannot act. Inside, use `cm-ocb` sections (a micro label, then the control), `cm-fieldrow` for a
   small ground beside its facts, and `cm-inst` for a plan line with its `cm-maim` aim grid.

   THE HEAD (phase G2, 2026-10-29), for the player heads of the match summary and PlayerMatchStats:
   - `eyebrow` is a line above the name, { label, icon }: the Text atom's label in the rating gold with the
     Icon before it ("Player of the match", a medal). The award card is the compact card of the side's wash.
   - `role` is his role icon after the name, `captain` the C badge (PlayerName's), `stars` his ability as
     the StarRating (0 to 1), all on the name's line.
   - `figures` is the figure group in place of the one figure: [{ label, value }], each the Text atom's
     label over the value in the display face ("Runs 94 · Balls 171 · SR 54.97"), right-aligned. */
export function PlayerCard({ name, initials, photo, team = "PAK", yours, compact, dim, onStrike, sub, tags = [], figure, figures, eyebrow, role, captain, stars, children, footer, style, ...rest }) {
  const h = React.createElement;
  const { Tag, Icon, Text, StarRating } = window.CricketManagerDesignSystem_9ca33b;
  const ini = initials || String(name || "").split(" ").map((w) => w[0]).slice(0, 2).join("");
  const ey = typeof eyebrow === "string" ? { label: eyebrow } : eyebrow;
  const marks = role || captain || stars != null;
  const nameLine = marks
    ? h("div", { className: "nl" },
        h("div", { className: "n" }, onStrike ? h("span", { className: "cm-dot", role: "img", "aria-label": "On strike" }) : null, name),
        role ? h(Icon, { name: role, className: "ri" }) : null,
        captain ? h("span", { className: "cap", title: "Captain", "aria-label": "Captain" }, "C") : null,
        stars != null ? h(StarRating, { value: stars, size: 12 }) : null)
    : h("div", { className: "n" }, onStrike ? h("span", { className: "cm-dot", role: "img", "aria-label": "On strike" }) : null, name);
  const end = figures && figures.length
    ? h("div", { className: "figs" }, figures.map((f, i) => h("div", { key: i }, h(Text, { role: "label" }, f.label), h("b", null, f.value))))
    : figure ? h("div", { className: "big" }, h("b", null, figure.value), h("span", null, figure.caption)) : null;
  return h("section", Object.assign({ className: "cm-oc" + (yours ? " yours" : "") + (compact ? " compact" : "") + (dim ? " dim" : ""),
    "aria-label": (ey ? ey.label + ": " : "") + name + (onStrike ? ", on strike" : ""),
    style: Object.assign({ "--team-color": "var(--team-" + String(team).toLowerCase() + ")" }, style) }, rest),
    h("div", { className: "cm-oh" },
      h("div", { className: "cm-ph" }, photo ? h("img", { src: photo, alt: "" }) : ini),
      h("div", { style: { minWidth: 0 } },
        ey ? h("span", { className: "ey" }, ey.icon ? h(Icon, { name: ey.icon, size: "small" }) : null, ey.label) : null,
        nameLine,
        sub ? h("div", { className: "sub" }, sub) : h("div", { className: "s" }, tags.map((t, i) => h(Tag, { key: i, tone: t.tone || "plain" }, t.label)))),
      end),
    children, footer);
}

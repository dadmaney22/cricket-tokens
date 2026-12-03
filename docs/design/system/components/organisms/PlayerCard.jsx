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
/* `head="stage"` is the Stage header (the user's decision of 2026-11-23, in its later form of 2026-11-24): a smaller head
   on a team-colour wash fading down (--opacity-stage-wash-top to -foot), the portrait ringed in the team colour with a
   soft shadow, the name in capitals, the strike dot after the name so the name lines up with the line under it, and a
   figure's bracket ("(162)" in "93* (162)") a size smaller. The name and the figure are checked against every team
   colour (src/Cricket.Web/tests/kit/stageContrast.test.ts: the worst, AUS's gold, is 8.3:1). Compact cards keep it. */
export function PlayerCard({ name, initials, photo, team = "PAK", yours, compact, dim, onStrike, sub, tags = [], figure, figures, eyebrow, role, captain, stars, head, children, footer, style, ...rest }) {
  const h = React.createElement;
  const { Tag, Icon, Text, StarRating, Motion } = window.CricketManagerDesignSystem_9ca33b;
  /* MOTION (the direction's "Bowling change"): when the card is given a new man, his card fades in over --duration-enter
     (times by --motion-scale), and his figures are his own from the first frame. Reduced motion: the new card in place. */
  const changed = Motion.useChanged(name);
  const ini = initials || String(name || "").split(" ").map((w) => w[0]).slice(0, 2).join("");
  const ey = typeof eyebrow === "string" ? { label: eyebrow } : eyebrow;
  const marks = role || captain || stars != null;
  const stage = head === "stage";
  const dot = onStrike ? h("span", { className: "cm-dot", role: "img", "aria-label": "On strike" }) : null;
  /* The figure's bracket a size smaller on the Stage header: "93* (162)" is the runs, then the balls. */
  const bracketed = (v) => {
    const at = stage && typeof v === "string" ? v.indexOf(" (") : -1;
    return at > 0 ? [v.slice(0, at), h("small", { key: "b", className: "br" }, v.slice(at))] : v;
  };
  const nameLine = marks
    ? h("div", { className: "nl" },
        h("div", { className: "n" }, stage ? null : dot, name, stage ? dot : null),
        role ? h(Icon, { name: role, className: "ri" }) : null,
        captain ? h("span", { className: "cap", title: "Captain", "aria-label": "Captain" }, "C") : null,
        stars != null ? h(StarRating, { value: stars, size: 12 }) : null)
    : h("div", { className: "n" }, stage ? null : dot, name, stage ? dot : null);
  const end = figures && figures.length
    ? h("div", { className: "figs" }, figures.map((f, i) => h("div", { key: i }, h(Text, { role: "label" }, f.label), h("b", null, bracketed(f.value)))))
    : figure ? h("div", { className: "big" }, h("b", null, bracketed(figure.value)), h("span", null, figure.caption)) : null;
  return h("section", Object.assign({ className: "cm-oc" + (yours ? " yours" : "") + (compact ? " compact" : "") + (dim ? " dim" : "") + (stage ? " stage" : "") + (changed ? " cm-xfade-" + (changed % 2) : ""),
    "aria-label": (ey ? ey.label + ": " : "") + name + (onStrike ? ", on strike" : ""),
    style: Object.assign({ "--team-color": "var(--team-" + String(team).toLowerCase() + ")" }, style) }, rest),
    h("div", { className: "cm-oh" },
      h("div", { className: "cm-ph" }, photo ? h("img", { src: photo, alt: "" }) : ini),
      h("div", { style: { minWidth: 0 } },
        ey ? h("span", { className: "ey" }, ey.icon ? h(Icon, { name: ey.icon, size: "small" }) : null, ey.label) : null,
        nameLine,
        sub ? h("div", { className: "sub" }, sub) : h("div", { className: "s" }, tags.map((t, i) => h(Tag, { key: i, tone: t.tone || "neutral" }, t.label)))),
      end),
    children, footer);
}

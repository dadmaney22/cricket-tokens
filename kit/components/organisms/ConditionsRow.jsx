import React from "react";

/* The day's conditions in one line, "Conditions · Sunny · swing a little", which opens the full reading.
   Sits in a footer, right-aligned beside the innings figures. The line is a quiet small Button; the icon is
   the sky, and the word carries it. The reading opens as the board's popover draws it: a head ("Conditions",
   and the `session` on its right), the rows, each a word (Ball, Sky, Swing, Seam, Turn, Bounce: the swing
   and the seam as words a bowler reads, "a little", never a figure), and an optional `note` under them on
   what has moved ("Swing has picked up since lunch"). */
export function ConditionsRow({ summary, icon, open = false, onToggle, details = [], session, note, style, ...rest }) {
  const h = React.createElement;
  const { Button, Icon } = window.CricketManagerDesignSystem_9ca33b;
  return h("div", Object.assign({ className: "cm-cond", style }, rest),
    h(Button, { variant: "quiet", size: "small", className: "cm-condbtn", "aria-haspopup": "dialog", "aria-expanded": open ? "true" : "false", onClick: onToggle },
      icon || null, h("span", null, "Conditions"), h("b", null, summary), h(Icon, { name: "down", size: "caret" })),
    open ? h("div", { className: "cm-condpop", role: "dialog", "aria-label": "Conditions" },
      h("div", { className: "hd" }, h("b", null, "Conditions"), session ? h("span", null, session) : null),
      h("dl", null, details.map(([k, v], i) => [h("dt", { key: "k" + i }, k), h("dd", { key: "v" + i }, v)])),
      note ? h("p", { className: "nt" }, note) : null) : null);
}

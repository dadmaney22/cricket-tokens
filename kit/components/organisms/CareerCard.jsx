import React from "react";

/* A career, as the front door and Load game show it (P2-01, U1, 2026-11-03). The profile hero's team wash
   (.cm-hero) in the side's colour, the large roundel, the side in the display face and a line under it (the
   manager, the post, the season), a FactRow of where it stands (the match in progress, the score, the series,
   the last results), and a foot: when it was saved on the left, the action on the right. Built from Roundel,
   FactRow, Text and Button. One part so the front door and Load game cannot drift. With no `action` the foot
   keeps only the saved line (Load game's card beside its list). */
export function CareerCard({ team = "PAK", name, sub, facts = [], saved, action, style, ...rest }) {
  const h = React.createElement;
  const { Roundel, FactRow, Button, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const tc = { "--team-color": "var(--team-" + String(team).toLowerCase() + ")" };
  return h("section", Object.assign({ className: "cm-hero cm-career", style: Object.assign({}, tc, style), "aria-label": [name, sub].filter(Boolean).join(", ") }, rest),
    h("div", { className: "hd" }, h(Roundel, { code: team, size: "large" }),
      h("div", null, h("h2", null, name), sub ? h("span", { className: "sub" }, sub) : null)),
    facts.length ? h(FactRow, { facts }) : null,
    (saved || action) ? h("div", { className: "ft" }, saved ? h("span", { className: "sv" }, saved) : h("span", null),
      action ? h(Button, { variant: "primary", size: "large", onClick: action.onClick }, action.label, h(Icon, { name: "right", size: 18 })) : null) : null);
}

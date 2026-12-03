import React from "react";

/* A list of roles he could fill, each with a radio to pick it and a star rating of how well he suits it.
   Stars are ability (gold #E3B341 on a grey track), in halves. Each role is the Button atom's row; the picked
   one is a row's selection, with a filled mint radio.
   Keyboard (the radio group pattern): one tab stop, on the chosen role; the arrow keys move to the next or previous role and
   choose it, going round at the ends; Home and End choose the first and last. */
function Stars({ v }) {
  const h = React.createElement;
  const out = [];
  for (let i = 1; i <= 5; i++) out.push(v >= i ? h("span", { key: i }, "★") : v >= i - 0.5 ? h("span", { key: i, className: "h" }, "★") : h("span", { key: i, className: "o" }, "★"));
  return h("span", { className: "cm-stars", role: "img", "aria-label": v + " of 5" }, out);
}
export function RoleSuitability({ roles = [], value, onChange, style, ...rest }) {
  const h = React.createElement;
  const { Button, Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="radio"]', orientation: "both", wrap: true, follow: true }, rest);
  return h("div", Object.assign({ className: "cm-roles", style, role: "radiogroup", "aria-label": "Role" }, rest, nav),
    h("div", { className: "rh" }, h(Text, { role: "label" }, "Pick"), h(Text, { role: "label" }, "Suits"), h(Text, { role: "label" }, "Role")),
    roles.map((r) => h(Button, { key: r.name, variant: "row", role: "radio", "aria-checked": r.name === value, selected: r.name === value,
      className: "cm-role" + (r.name === value ? " on" : ""), onClick: () => onChange && onChange(r.name) },
      h("span", { className: "rad" }), h(Stars, { v: r.suits }), h("span", null, r.name))));
}

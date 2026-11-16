import React from "react";

/* A choice that needs a line of evidence beside it: the over break's "who bowls next", each bowler with
   his figures and a word on why or why not. The Button atom's row: selected is a row's selection (the key
   fill and 600); a choice that is not allowed stays visible, disabled, with its reason.

   `radio` (P2-04, 2026-11-03: an NOC's three answers) makes it one option of a radio group: role="radio"
   with aria-checked, a radio mark before the title (filled in the accent when chosen, so the choice is a
   shape as well as the fill), and the `sub` line the option's description (aria-describedby), so the
   consequence is heard after the answer's name. The group (role="radiogroup", one tab stop, the arrows
   move the choice) is the screen's. */
export function OptionRow({ title, sub, figure, aside, selected, disabled, radio, onClick, style, ...rest }) {
  const h = React.createElement;
  const { Button } = window.CricketManagerDesignSystem_9ca33b;
  const did = React.useId();
  const aria = radio
    ? { role: "radio", "aria-checked": selected ? "true" : "false", "aria-describedby": sub ? did : undefined, tabIndex: selected ? 0 : -1 }
    : { "aria-pressed": selected ? "true" : "false" };
  return h(Button, Object.assign({ variant: "row", className: "cm-option" + (radio ? " radio" : ""), selected, disabled, onClick, style }, aria, rest),
    radio ? h("span", { className: "rad", "aria-hidden": "true" }) : null,
    h("span", { className: "t" }, title, sub ? h("small", { id: radio ? did : undefined }, sub) : null),
    figure != null ? h("span", { className: "fig" }, figure) : h("span", null),
    aside != null ? h("span", { className: "as" }, aside) : h("span", null));
}

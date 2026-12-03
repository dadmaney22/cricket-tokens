import React from "react";

/* A choice that needs a line of evidence beside it: the over break's "who bowls next", each bowler with
   his figures and a word on why or why not. The Button atom's row: selected is a row's selection (the key
   fill and 600); a choice that is not allowed stays visible, disabled, with its reason.

   `radio` (P2-04, 2026-11-03: an NOC's three answers) makes it one option of a radio group: role="radio"
   with aria-checked, a radio mark before the title (filled in the accent when chosen, so the choice is a
   shape as well as the fill), and the `sub` line the option's description (aria-describedby), so the
   consequence is heard after the answer's name. The group is the screen's (role="radiogroup" around the rows); the keyboard is the radio group pattern's and the
   rows do it themselves: one tab stop, on the chosen row (the first when none is chosen); the arrow keys move to the next
   or previous row and choose it, going round at the ends; Home and End choose the first and last. */
export function OptionRow({ title, sub, figure, aside, selected, disabled, radio, onClick, style, ...rest }) {
  const h = React.createElement;
  const { Button, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const did = React.useId();
  const rid = React.useId();
  const group = { selector: '[role="radio"]', orientation: "both", wrap: true, follow: true, root: (el) => el.closest('[role="radiogroup"]') };
  /* The group's one tab stop is the chosen radio (the first when none is chosen). Each row sets it for the whole group,
     which is idempotent, so no row needs to know its siblings; the row is found by an attribute because a function
     component takes no ref in React 18. */
  React.useLayoutEffect(() => {
    if (!radio) return;
    const me = document.querySelector('[data-rid="' + rid + '"]'), g = me && me.closest('[role="radiogroup"]');
    if (!g) return;
    const list = Keyboard.enabled(g, group.selector);
    Keyboard.stopAt(list, list.find((x) => x.matches(Keyboard.SELECTED)) || list[0]);
  });
  const aria = radio
    ? { role: "radio", "aria-checked": selected ? "true" : "false", "aria-describedby": sub ? did : undefined, "data-rid": rid }
    : { "aria-pressed": selected ? "true" : "false" };
  return h(Button, Object.assign({ variant: "row", className: "cm-option" + (radio ? " radio" : ""), selected, disabled, onClick, style }, aria, rest,
    radio ? { onKeyDown: (e) => { if (rest.onKeyDown) rest.onKeyDown(e); if (!e.defaultPrevented) Keyboard.rovingKeys(e, group); } } : null),
    radio ? h("span", { className: "rad", "aria-hidden": "true" }) : null,
    h("span", { className: "t" }, title, sub ? h("small", { id: radio ? did : undefined }, sub) : null),
    figure != null ? h("span", { className: "fig" }, figure) : h("span", null),
    aside != null ? h("span", { className: "as" }, aside) : h("span", null));
}

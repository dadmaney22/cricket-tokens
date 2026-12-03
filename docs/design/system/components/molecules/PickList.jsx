import React from "react";

/* A library list: pick one item to edit beside it (fields, bowler plans). Each item is the Button atom's
   row, and the picked one carries the shared selection, a fill. Boards 10 to 11b add an accent edge to the open
   item (`md-pli.on`); a selection is a fill and only a warning keeps an edge (the user's rule of 2026-10-26),
   so the edge waits on the user's word. An item's `sub` ("Custom", "Team plan") sits on the right of its name; `stacked` puts every sub
   under its name instead, for subs too long to share the line ("Custom · overs 1–15, 81–90", the fields
   library). An item may lead with an icon (his role) and be marked `out` (injured: the line muted and its sub
   in the negative colour). An item with `group` starts a headed group. Creating a new one closes the list as
   a bordered Button with a plus, so it reads as an action, not a row.

   `option` makes it a bound list (P2-10, U4, 2026-11-03: Series › Tables' forty-odd competitions): a listbox
   with one tab stop, each item the Button row's `option` (role="option", aria-selected), each headed group a
   role="group" named by its heading, and the keyboard the listbox pattern's: the list is one tab stop (the picked item, else the first), Up and Down move
   along it across the headed groups, Home and End go to the ends, typing goes to the next item that starts with the
   letters, Enter or Space picks. Without it the
   list stays a nav of buttons, as the fields library is. Drawn the same either way. */
export function PickList({ items = [], value, onChange, createLabel, onCreate, stacked = false, option = false, label = "List", style, ...rest }) {
  const h = React.createElement;
  const { Button, Icon, Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="option"]', orientation: "vertical", typeahead: true }, rest);
  const row = (x) => h(Button, { key: x.value, variant: "row", className: "it" + (x.out ? " out" : ""), selected: x.value === value, option,
    "aria-current": !option && x.value === value ? "true" : undefined, onClick: onChange ? () => onChange(x.value) : undefined },
    h("span", { className: "l" }, x.icon ? (typeof x.icon === "string" ? h(Icon, { name: x.icon }) : x.icon) : null, h("span", null, x.label)),
    x.sub ? h("small", null, x.sub) : null);
  const out = [];
  if (option) {
    let grp = null;
    items.forEach((x) => {
      if (x.group || !grp) {
        grp = { name: x.group, rows: [] };
        out.push(grp);
      }
      grp.rows.push(x);
    });
    return h("div", Object.assign({ className: "cm-picklist" + (stacked ? " stacked" : ""), role: "listbox", "aria-label": label, style }, rest, nav),
      out.map((g, i) => g.name
        ? h("div", { key: i, role: "group", "aria-label": g.name }, h(Text, { role: "label", className: "grp", "aria-hidden": true }, g.name), g.rows.map(row))
        : g.rows.map(row)));
  }
  items.forEach((x) => {
    if (x.group) out.push(h(Text, { key: "g" + x.value, role: "label", className: "grp" }, x.group));
    out.push(row(x));
  });
  return h("nav", Object.assign({ className: "cm-picklist" + (stacked ? " stacked" : ""), "aria-label": label, style }, rest), out,
    createLabel ? h(Button, { size: "small", icon: "plus", className: "new", onClick: onCreate }, createLabel) : null);
}

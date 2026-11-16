import React from "react";

/* The actions for one man in a table, opened from his row (click, Enter, or the menu key) rather than a
   column of buttons per action, as the team sheet's boards draw it: a header naming him ("Babar Azam ·
   No. 4"), then each action with its icon or badge, grouped by rules. Each action is the Button atom's row.
   An action he cannot take stays in the list with a short reason on the right; its words and icon fade,
   the reason does not, so the reason is always readable (in the secondary ink: the muted is 3.9:1 on the
   overlay, P2-09). An action he can take may carry a note there too ("Stand-in"). It is never hidden. A badge is a letter or number
   in a small square (C for captain, filled; 12 for twelfth man, outlined); an icon may carry a subscript
   (the new-ball 1 and 2). */
export function RowMenu({ title, items = [], label, style, ...rest }) {
  const h = React.createElement;
  const { Button, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const mark = (x) => x.badge
    ? h("span", { className: "rb" + (x.badgeOutline ? " out" : "") }, x.badge)
    : x.icon ? h("span", { className: "ri" }, h(Icon, { name: x.icon, size: 14 }), x.sub ? h("sub", null, x.sub) : null)
    : h("span", { className: "ri" });
  return h("div", Object.assign({ className: "cm-rowmenu", role: "menu", "aria-label": label || title || "Player actions", style }, rest),
    title ? h("div", { className: "hd" }, h("span", { className: "cm-mlab" }, title)) : null,
    items.map((x, i) => x.divider ? h("hr", { key: i }) : h(Button, { key: i, variant: "row", className: "mi", role: "menuitem",
      "aria-disabled": x.disabled ? "true" : undefined, onClick: x.disabled ? undefined : x.onSelect },
      mark(x), h("span", { className: "l" }, x.label), x.reason ? h("small", null, x.reason) : null)));
}

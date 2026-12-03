import React from "react";

/* Which columns a player table shows, grouped (Player info, Batting, Bowling, Fielding). Each column is the
   Checkbox atom; one the game cannot fill yet stays listed, disabled, with a short reason as its detail; it
   is never hidden. The close is the quiet IconButton.
   Keyboard (a non-modal dialog, as the Popover): focus moves to the first column when something was focused to open it,
   Escape calls `onClose` and gives focus back, Tab is not trapped, Space toggles the column in focus. */
export function ColumnsPanel({ title = "Columns", groups = [], onToggle, onClose, style, ...rest }) {
  const h = React.createElement;
  const { Checkbox, IconButton, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const box = React.useRef(null);
  Keyboard.useDialog(box, { onClose });
  return h("div", Object.assign({ ref: box, tabIndex: -1, className: "cm-colpanel", role: "dialog", "aria-label": title, style }, rest),
    h("div", { className: "hd" }, h("b", null, title), onClose ? h(IconButton, { icon: "x", label: "Close", onClick: onClose }) : null),
    h("div", { className: "grps" }, groups.map((g, gi) => h("div", { key: gi, className: "grp" }, h("span", { className: "cm-mlab" }, g.label),
      g.items.map((it, ii) => h(Checkbox, { key: ii, label: it.label, detail: it.reason, checked: !!it.checked, disabled: !!it.disabled,
        onChange: onToggle ? () => onToggle(gi, ii) : undefined }))))));
}

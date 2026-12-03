import React from "react";

/* A panel that opens over the screen from the control that asked for it: the team sheet's columns, the
   conditions reading. A titled head with a close (the quiet IconButton), a body, an optional foot. It is
   positioned by the screen; it does not dim anything behind it.
   Keyboard (a non-modal dialog): when something was focused to open it, focus moves to its first control, and Escape calls
   `onClose` and gives focus back to that control. Tab is not trapped: it leaves the popover and the screen decides whether
   that closes it. */
export function Popover({ title, onClose, children, footer, width = 340, style, ...rest }) {
  const h = React.createElement;
  const { IconButton, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const box = React.useRef(null);
  Keyboard.useDialog(box, { onClose });
  return h("div", Object.assign({ ref: box, tabIndex: -1, className: "cm-popover", role: "dialog", "aria-label": typeof title === "string" ? title : undefined, style: Object.assign({ width }, style) }, rest),
    h("div", { className: "hd" }, h("b", null, title), onClose ? h(IconButton, { icon: "x", label: "Close", size: "small", onClick: onClose }) : null),
    h("div", { className: "bd" }, children),
    footer ? h("div", { className: "ft" }, footer) : null);
}

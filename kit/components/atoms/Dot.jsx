import React from "react";

/* A small accent dot that marks one thing in a list. on-strike (--on-strike-dot-size) sits before the
   batter facing; unread (--unread-dot-size) sits before a message not yet opened, and once `read` it
   keeps its place but draws nothing, so the rows do not shift as messages are read. It never carries
   the meaning alone: the row it marks says it in words too (a label, an aria-label). */
export function Dot({ kind = "on-strike", read, label, style, ...rest }) {
  const h = React.createElement;
  const k = kind === "unread" ? "unread" : "on-strike";
  return h("span", Object.assign({ className: "cm-dot " + k + (read ? " read" : ""), role: label ? "img" : undefined,
    "aria-label": label, "aria-hidden": label ? undefined : true, style }, rest));
}
Dot.kinds = ["on-strike", "unread"];

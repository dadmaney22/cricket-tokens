import React from "react";

/* A row: content on the left, actions pushed to the right. Under a screen title, above a table, in a
   card's foot. `wrap` lets a long row fold rather than squeeze. */
export function ActionRow({ children, actions, wrap, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-actionrow" + (wrap ? " wrap" : ""), style }, rest),
    children, actions ? h("span", { className: "push" }, actions) : null);
}

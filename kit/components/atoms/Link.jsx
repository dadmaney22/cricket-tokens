import React from "react";

/* Text that goes somewhere. default is the accent, for "See all", "Open the squad", "Commentary": a
   small destination beside content. on-name is a player's name that opens his profile: it keeps the
   name's own type (it inherits the size and face of the line it sits in) and turns accent and
   underlined on hover, so a table of names is not a table of links until the pointer asks.

   With `href` it is an anchor; without, a button, so it takes focus and the keyboard either way. */
export function Link({ variant = "default", href, children, onClick, style, className, ...rest }) {
  const h = React.createElement;
  const cls = "cm-link cm-st " + (variant === "on-name" ? "on-name" : "default") + (className ? " " + className : "");
  if (href) return h("a", Object.assign({ href, className: cls, onClick, style }, rest), children);
  return h("button", Object.assign({ type: "button", className: cls, onClick, style }, rest), children);
}
Link.variants = ["default", "on-name"];

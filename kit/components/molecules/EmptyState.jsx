import React from "react";

/* What a place looks like with nothing in it: a dashed box with one plain line saying what happens now
   ("Everyone bats to the team plan") and, when there is one, the action that changes it. Empty is
   normal, never a failure, so it never apologises. */
export function EmptyState({ title, children, action, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-empty", style }, rest), h("b", null, title), children ? h("span", null, children) : null, action || null);
}

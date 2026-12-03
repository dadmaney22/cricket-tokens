import React from "react";

/* What a place looks like with nothing in it: a dashed box with one plain line saying what happens now
   ("Everyone bats to the team plan") and, when there is one, the action that changes it. Empty is
   normal, never a failure, so it never apologises.
   `variant="line"` is the one-line form (review item 29, the innings break's key moment while it is unbuilt): on the
   panel surface with the dashed edge, the title, then the action (a Planned Tag), then the sentence, on one line. */
export function EmptyState({ title, children, action, variant, style, ...rest }) {
  const h = React.createElement;
  if (variant === "line") return h("div", Object.assign({ className: "cm-empty line", style }, rest), h("b", null, title), action || null, children ? h("span", null, children) : null);
  return h("div", Object.assign({ className: "cm-empty", style }, rest), h("b", null, title), children ? h("span", null, children) : null, action || null);
}
EmptyState.variants = ["block", "line"];

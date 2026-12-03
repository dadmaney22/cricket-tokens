import React from "react";

/* A setting and where it came from. A value the manager set for this man is drawn in text colour with
   "Custom" in mint; one that follows the team plan is grey with "Team plan"; the captain's is grey with
   "Captain". Grey means "follows": the rule that lets a whole table be read at a glance for exceptions. */
const WORD = { own: "Custom", team: "Team plan", captain: "Captain" };
export function PlanSource({ from = "team", word, children, style, ...rest }) {
  const h = React.createElement;
  return h("span", Object.assign({ className: "cm-plansrc " + from, style }, rest),
    children != null ? h("span", { className: "v" }, children) : null,
    h("small", null, word || WORD[from] || from));
}

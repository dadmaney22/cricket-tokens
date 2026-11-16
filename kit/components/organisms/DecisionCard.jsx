import React from "react";

/* A question the match is waiting on, set apart in the warning tint: the question, the one fact it turns
   on, and its answers. Used where play cannot go on without the manager.

   Two variants, closed. `equal` (the default) draws every answer as the same bordered Button, so none is
   nudged: a question with no answer the captain would give. `suggested` draws the answer the captain would
   give (the one marked `suggested`) as the primary Button and the others bordered, because the manager who
   agrees should be able to say "yes, fine" at a glance (the follow-on, board 19b; the user's decision,
   2026-10-30). The suggestion is a weight, not a colour alone: filled against bordered, and the answer's
   own words.

   `answers` are the card's to draw ({label, suggested, detail, onClick}); `actions` is still read for a
   caller that composes its own Buttons, drawn as given. */
export function DecisionCard({ title, children, actions, answers, variant = "equal", style, ...rest }) {
  const h = React.createElement;
  const { Button } = window.CricketManagerDesignSystem_9ca33b;
  const suggests = variant === "suggested";
  const drawn = answers ? answers.map((a, i) => h(Button, {
    key: i, variant: suggests && a.suggested ? "primary" : "default", title: a.detail, onClick: a.onClick,
  }, a.label)) : actions;
  return h("section", Object.assign({ className: "cm-ask" + (suggests ? " suggested" : ""), role: "group", "aria-label": title, style }, rest),
    h("h3", null, title), children ? h("span", { className: "fact" }, children) : null, drawn ? h("div", { className: "btns" }, drawn) : null);
}
DecisionCard.variants = ["equal", "suggested"];

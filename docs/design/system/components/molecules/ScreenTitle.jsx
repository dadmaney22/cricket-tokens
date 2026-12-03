import React from "react";

/* A screen's own title: the name in display type, one line under it, and the screen's primary action at
   the right. The line states one fact ("Individual instructions override the team plan."), never
   narration. The line is the Text atom's small role (secondary is its usual tone). */
export function ScreenTitle({ title, line, children, actions, style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  return h("div", Object.assign({ className: "cm-title", style }, rest),
    h("div", null, h("h1", null, title), line ? h(Text, { role: "small", as: "div", className: "ln" }, line) : null, children || null), actions ? h("div", { className: "act" }, actions) : null);
}

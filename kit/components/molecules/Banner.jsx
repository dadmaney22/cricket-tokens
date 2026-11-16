import React from "react";

/* A line across the top of a screen about the state it is in: "Replacing Imam-ul-Haq, pick his
   replacement". `accent` is a change in progress (tinted, mint icon); `neutral` is a passing fact;
   `warning` is a state the manager must act on before a known moment (the board's final warning, P2-04,
   2026-11-03: warm tint, warning edge and icon, the words saying when and what). One action at most, on the
   right. It is polite (role="status"): read when it arrives, never interrupting. */
export function Banner({ tone = "accent", icon = "alert", title, children, action, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("div", Object.assign({ className: "cm-banner " + tone, role: "status", style }, rest),
    h(Icon, { name: icon, size: 16 }),
    h("span", { className: "tx" }, title ? h("b", null, title) : null, children ? h("span", null, children) : null),
    action ? h("span", { className: "act" }, action) : null);
}
Banner.tones = ["accent", "neutral", "warning"];

import React from "react";

/* One phase of a plan, adjusted in place: its name and overs on the left, its controls on the right
   (pace and spin approach sliders, stacked). The phase in play now is a fill, never an edge bar, and the
   word NOW under its overs, so the fill is never the only sign (phase G2, as the boards and the app draw it). */
export function PhaseRow({ phase, sub, now, children, style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  return h("div", Object.assign({ className: "cm-phaserow" + (now ? " now" : ""), "aria-current": now ? "step" : undefined, style }, rest),
    h("span", { className: "ph" }, h("b", null, phase), sub ? h("small", null, sub) : null,
      now ? h(Text, { role: "label", tone: "accent" }, "Now") : null),
    h("div", { className: "ctl" }, children));
}

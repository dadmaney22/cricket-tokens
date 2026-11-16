import React from "react";

/* The state of play and its controls, across the foot of every live screen: why play stopped and what comes
   next on the left; Skip to, a Ball / Over step and the primary on the right. When the match is over it
   becomes the way out. Replaces the play block that sat at the foot of the decision column. */
export function PlayFooter({ state, next, done = false, step = "Ball", onStep, onSkip, primary = "Play on", onPrimary, style, ...rest }) {
  const h = React.createElement;
  const ns = window.CricketManagerDesignSystem_9ca33b;
  const Icon = ns.Icon, Button = ns.Button, Segmented = ns.Segmented;
  return h("div", Object.assign({ className: "cm-footbar cm-playfoot", role: "region", "aria-label": "Play", style }, rest),
    h("div", { className: "st" }, h("span", { className: "cm-okic" + (done ? "" : " warn") }, h(Icon, { name: done ? "check" : "pause" })),
      h("span", null, h("b", null, state), next ? h("small", null, next) : null)),
    done ? null : h(Button, { icon: h(Icon, { name: "skip", size: 13 }), onClick: onSkip }, "Skip to"),
    done ? null : h(Segmented, { options: ["Ball", "Over"], value: step, onChange: onStep, label: "Step" }),
    h(Button, { variant: "primary", icon: done ? null : h(Icon, { name: "play", size: 13 }), onClick: onPrimary }, primary));
}

import React from "react";

/* The loading mark: a cricket ball turning on its seam (the user's second motion brainstorm, 2026-11-23, board Subtle,
   tile 1), in place of any generic spinner wherever the game is loading or simulating. The seam turns about the ball's
   axis (a flip over --duration-spin) while the ball wobbles slowly off it (--duration-wobble); neither says how far the
   work has got, which is a Meter's job beside it. It never stands for a wait the work does not have: it is drawn only
   while the presenter says the game is working.

   Still form: under reduced motion the ball is drawn still, seam up. `label` names the work for a reader ("Advancing");
   without one the mark is decoration beside words that already say it. */
export function SeamMark({ size = 24, label, style, ...rest }) {
  const h = React.createElement;
  return h("svg", Object.assign({ className: "cm-seam", width: size, height: size, viewBox: "0 0 24 24", role: label ? "img" : undefined,
    "aria-label": label || undefined, "aria-hidden": label ? undefined : "true", style }, rest),
    h("circle", { cx: 12, cy: 12, r: 10, className: "ball" }),
    h("g", { className: "seam" },
      h("path", { d: "M10 2.3 C 6.6 7, 6.6 17, 10 21.7" }),
      h("path", { d: "M14 2.3 C 17.4 7, 17.4 17, 14 21.7" }),
      h("path", { className: "st", d: "M8.2 6 l-1.4 -.4 M7.6 9.2 l-1.5 -.1 M7.4 12 h-1.5 M7.6 14.8 l-1.5 .1 M8.2 18 l-1.4 .4 M15.8 6 l1.4 -.4 M16.4 9.2 l1.5 -.1 M16.6 12 h1.5 M16.4 14.8 l1.5 .1 M15.8 18 l1.4 .4" })));
}

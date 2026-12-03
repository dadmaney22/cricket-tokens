import React from "react";

/* The frame every screen sits in: the header band, then an optional band (the score band on match day),
   an optional tab row, the body, and an optional footer bar. Only the body scrolls, so the header, the
   band and the footer's actions never leave the screen. The frame is the app's full window; the 1280 x 720
   minimum is the design floor every screen is checked at.

   Motion (docs/pm/motion-direction.md): `page` names the screen in the body, and a new one arrives. `travel` says how:
   "forward" slides it in from the right and "back" from the left (the side of the nav item it was reached from, by the
   header band's order), "rise" fades and lifts it (into or out of a match, where there is no nav direction); none draws
   it in place. Clicks land during it. `pace="fast"` halves every match-day time in the frame (--motion-scale) while a
   match is simulated quickly. */
export function ScreenFrame({ header, band, tabs, footer, children, team, page, travel, pace, style, ...rest }) {
  const h = React.createElement;
  /* The body is not remounted for a new screen (what the screen keeps across its entries lives inside it): the move is
     restarted by alternating between two identical animations, one per change of `page`. */
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const moves = Motion.useChanged(page);
  const how = moves && (travel === "forward" || travel === "back" || travel === "rise") ? travel : undefined;
  return h("div", Object.assign({ className: "cm-frame", "data-pace": pace === "fast" ? "fast" : undefined, style: Object.assign(team ? { "--team-color": "var(--team-" + String(team).toLowerCase() + ")" } : {}, style) }, rest),
    header || null, band || null, tabs || null,
    h("div", { className: "cm-frame-body" + (how ? " cm-arrive-" + (moves % 2) : ""), "data-travel": how }, children),
    footer || null);
}

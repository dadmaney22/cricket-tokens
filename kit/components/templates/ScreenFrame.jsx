import React from "react";

/* The frame every screen sits in: the header band, then an optional band (the score band on match day),
   an optional tab row, the body, and an optional footer bar. Only the body scrolls, so the header, the
   band and the footer's actions never leave the screen. The frame is the app's full window; the 1280 x 720
   minimum is the design floor every screen is checked at. */
export function ScreenFrame({ header, band, tabs, footer, children, team, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-frame", style: Object.assign(team ? { "--team-color": "var(--team-" + String(team).toLowerCase() + ")" } : {}, style) }, rest),
    header || null, band || null, tabs || null,
    h("div", { className: "cm-frame-body" }, children),
    footer || null);
}

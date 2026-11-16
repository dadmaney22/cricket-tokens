import React from "react";

/* A state as a mark and a word in its colour, with no box: fit, doubtful, legal field, 1 to fix. The glyph
   carries the state as well as the colour. `info` is a wait the game is holding for, neither good nor bad
   (rain, bad light: 19c), in the info blue; it usually names its own icon (`rain`), and its own mark is the
   clock. */
const MARK = { ok: "check", warn: "alert", neg: "x", muted: "dots", info: "clock" };
export function StatusLine({ tone = "ok", icon, children, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return h("span", Object.assign({ className: "cm-status " + tone, style }, rest), h(Icon, { name: icon || MARK[tone] || "check", size: 13 }), children);
}

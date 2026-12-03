import React from "react";

/* The results ticker, while the season advances or a season is simulated (docs/pm/motion-direction.md, "Advancing days,
   simulating"): the seam turning (SeamMark) beside what the game is doing, a bar that fills with the work's real progress
   (`done` of `total`, the presenter's own count, never a guess), and the results from the rest of the world arriving as
   rows, newest first, each fading and lifting in (--duration-enter). The motion only reports progress and never adds
   time: the ticker is drawn while the work runs and goes when it ends.

   `items` are { id, text }: `id` is what the row is (a fixture), so a row that is already there never arrives twice.
   The bar is a progressbar for a reader; the rows are not announced one by one.

   Still form: under reduced motion the rows appear in place and the bar steps to each new value. */
export function Ticker({ label = "Advancing", done = 0, total = 0, items = [], style, ...rest }) {
  const h = React.createElement;
  const { SeamMark, Text } = window.CricketManagerDesignSystem_9ca33b;
  const share = total > 0 ? Math.max(0, Math.min(1, done / total)) : 0;
  const of = total > 0 ? done + " of " + total : null;
  return h("div", Object.assign({ className: "cm-ticker", "aria-busy": "true", style }, rest),
    h("div", { className: "hd" }, h(SeamMark, { size: 22 }), h(Text, { role: "body", tone: "primary" }, label),
      of ? h(Text, { role: "caption", tone: "secondary", className: "of" }, of) : null),
    h("span", { className: "bar", role: "progressbar", "aria-label": label, "aria-valuemin": 0, "aria-valuemax": total || undefined,
      "aria-valuenow": total ? done : undefined, "aria-valuetext": of || undefined },
      h("span", { className: "fill", style: { width: share * 100 + "%" } })),
    items.length ? h("ul", { className: "rows" }, items.map((it) => h("li", { key: it.id, className: "row" }, it.text))) : null);
}

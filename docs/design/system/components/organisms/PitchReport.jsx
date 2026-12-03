import React from "react";

/* The reading of a strip (P5-07, U7, 2026-11-03), as P2-07's team sheet drew its Pitch report card: a Panel
   whose head carries the `basis` in the note ink ("Estimate" on the team sheet, "Expected" days before,
   "Morning reading" on the day), then the `headline` (the two strongest traits, "Firm, with little grass"), the
   `traits`, each a condition Icon, its name and a hedged sentence ("Turn should grow from day three": will,
   should and may are the confidence, so no mark carries it), an optional `forecast` by day under a rule, and a
   `note`. The team sheet, Match day › Opposition's Conditions (this strip, or the hosts') and Squad ›
   Selection's pitch card read the same reading, so they draw it with one part. Every fact is a word; never an
   engine figure. Built from Panel (a Surface card), KeyValues, Icon and Text. */
export function PitchReport({ title = "Pitch report", basis, headline, traits = [], forecast, note, style, ...rest }) {
  const h = React.createElement;
  const { Panel, KeyValues, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const rows = (items) => items.map((it) => ({
    key: it.label,
    icon: h(Icon, { name: it.icon, size: 14, className: it.icon === "sun" ? "sun" : undefined }),
    value: it.text,
  }));
  return h(Panel, Object.assign({ title, className: "cm-pitchrep", aside: basis ? h("span", { className: "basis" }, basis) : null, padded: false, style }, rest),
    h("div", { className: "pr-body" },
      headline ? h("p", { className: "pr-lead" }, headline) : null,
      traits.length ? h(KeyValues, { align: "left", items: rows(traits) }) : null,
      forecast && forecast.length ? [h("hr", { key: "hr" }), h("span", { key: "fh", className: "cm-mlab" }, "Forecast"),
        h(KeyValues, { key: "fc", align: "left", items: rows(forecast) })] : null,
      note ? h("p", { className: "pr-note" }, note) : null));
}

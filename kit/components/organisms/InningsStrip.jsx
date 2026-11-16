import React from "react";

/* Pick the whole match or one innings, as page tabs (the SegmentItem atom's page kind) that carry each
   side's roundel and score. On post-match. The tabs are made from the innings played, so the strip is a
   bound list: a tablist that owns the one selection, each tab the SegmentItem's option form.

   `variant="chips"` is the live scorecard's selector (board 14): the same tabs as bordered chips, each the
   side's roundel, the innings ("1st innings") and its score in <b>; the chosen one takes the accent's subtle
   fill and edge and its score the accent. A strip of chips reads as a choice among a few innings above one
   card, where the underlined tabs read as the page's sections. */
export function InningsStrip({ items = [], value, onChange, label = "Match summary", variant = "tabs", style, ...rest }) {
  const h = React.createElement;
  const { Roundel, SegmentItem } = window.CricketManagerDesignSystem_9ca33b;
  const chips = variant === "chips";
  return h("nav", Object.assign({ className: "cm-innstrip" + (chips ? " chips" : ""), role: "tablist", "aria-label": label, style }, rest),
    items.map((x) => h(SegmentItem, { key: x.value, kind: "page", option: true, label: x.score ? x.label + " · " + x.score : x.label, selected: x.value === value,
      onClick: onChange ? () => onChange(x.value) : undefined },
      x.code ? h(Roundel, { code: x.code, size: "small" }) : null,
      x.label,
      x.score ? h("span", { className: "sc" }, " · ", h("b", null, x.score)) : null)));
}

import React from "react";

/* Pick the whole match or one innings, as page tabs (the SegmentItem atom's page kind) that carry each
   side's roundel and score. On post-match. The tabs are made from the innings played, so the strip is a
   bound list: a tablist that owns the one selection, each tab the SegmentItem's option form. Keyboard (the tabs pattern, automatic activation: choosing an innings costs nothing):
   the strip is one tab stop, on the chosen tab; Left and Right move to the next tab and choose it, going round at the ends,
   Home and End choose the first and last.

   `variant="chips"` is the live scorecard's selector (board 14): the same tabs as bordered chips, each the
   side's roundel, the innings ("1st innings") and its score in <b>; the chosen one takes the accent's subtle
   fill and edge and its score the accent. A strip of chips reads as a choice among a few innings above one
   card, where the underlined tabs read as the page's sections.

   Motion: the tabs' accent rule glides to the chosen innings, as TabBar's does; the chips change colour only. */
export function InningsStrip({ items = [], value, onChange, label = "Match summary", variant = "tabs", style, ...rest }) {
  const h = React.createElement;
  const { Roundel, SegmentItem, Keyboard, Motion } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="tab"]', orientation: "horizontal", wrap: true, follow: true }, rest);
  const chips = variant === "chips";
  const row = React.useRef(null);
  Motion.useIndicator(row, chips ? ".cm-innstrip-none" : ".cm-segitem.on", value);
  return h("nav", Object.assign({ className: "cm-innstrip" + (chips ? " chips" : ""), role: "tablist", "aria-label": label, style }, rest, nav,
    { ref: (el) => { row.current = el; if (typeof nav.ref === "function") nav.ref(el); else if (nav.ref) nav.ref.current = el; } }),
    items.map((x) => h(SegmentItem, { key: x.value, kind: "page", option: true, label: x.score ? x.label + ", " + x.score : x.label, selected: x.value === value,
      onClick: onChange ? () => onChange(x.value) : undefined },
      x.code ? h(Roundel, { code: x.code, size: "small" }) : null,
      x.label,
      x.score ? h("span", { className: "sc" }, h("span", { className: "cm-sr" }, ", "), h("b", null, x.score)) : null)));
}

import React from "react";

/* A meter: a proportion of something, small enough to sit in a table cell or a summary. Two variants, closed (item 3 of the
   2026-11-23 review, the user's decision; the rounded pill track and the capitals label went):

   - ruled (the default): one row, the label in the secondary ink, a flat 6px bar on the raised step with square ends
     filled to the value in the band's ink, and the figure at the right in 600. The meter everywhere unless a screen asks
     for the other: the moment cards' Dot balls and In control, fitness lists, pitch wear. Reads like a ledger.
   - figure: the figure leads in the display face at the title size; the label under it in the caption size, secondary,
     sentence case; under that a 2px hairline on the border colour filled to the value, square ends. For a meter whose
     number is the point, standing alone or in a short row of big figures.

   Bands are semantic and reserved for meaning: a stamina meter running low is a warning, a pitch that is holding together
   is not "positive", it is neutral. The figure is text, so no fact rests on the fill alone; the bar is a picture named by
   the label and the value. */
const METER_FILLS = { accent: "var(--accent)", positive: "var(--positive)", warning: "var(--warning)", negative: "var(--negative)" };

export function Meter({ value = 0, band = "accent", label, figure, variant = "ruled", width, className, style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  const share = Math.max(0, Math.min(1, value));
  const bar = h("span", { className: "bar", role: "img", "aria-label": label ? label + ": " + Math.round(share * 100) + "%" : undefined },
    h("span", { className: "fill cm-fillgrow", style: { width: share * 100 + "%", background: METER_FILLS[band] || METER_FILLS.accent } }));
  const figure_ = variant === "figure";
  return h("span", Object.assign({ className: "cm-meter " + (figure_ ? "figure" : "ruled") + (className ? " " + className : ""), style: Object.assign({ width }, style) }, rest),
    figure_
      ? [figure != null ? h("b", { key: "f", className: "fg" }, figure) : null,
        label ? h(Text, { key: "l", role: "caption", tone: "secondary", className: "lb" }, label) : null,
        h(React.Fragment, { key: "b" }, bar)]
      : [label ? h(Text, { key: "l", role: "small", tone: "secondary", className: "lb" }, label) : null,
        h(React.Fragment, { key: "b" }, bar),
        figure != null ? h(Text, { key: "f", role: "small", tone: "primary", className: "fg" }, figure) : null]);
}
Meter.variants = ["ruled", "figure"];

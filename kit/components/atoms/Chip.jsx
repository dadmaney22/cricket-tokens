import React from "react";

/* A small filled label: a format, a count, a position. Low contrast so a table full of them does not
   turn into a fruit salad. Six tones, closed: neutral, accent, positive, negative, warning, info. A Chip
   labels a fact; a state a player should notice is a Tag, which carries a mark.

   The action form: given `onClick` it is a small bordered action ("+ 2 wickets in 5 overs", to add a
   suggested trigger), drawn with the shared hover, focus and selection states; `pressed` selects it.

   PositionPill merged here (decision 2, 2026-10-29): a league position is a Chip holding the number
   and its movement arrow, neutral, or accent for the places that matter (promotion, qualification). */
const TONES = ["neutral", "accent", "positive", "negative", "warning", "info"];

export function Chip({ tone = "neutral", onClick, pressed, disabled, children, style, ...rest }) {
  const h = React.createElement;
  const t = TONES.indexOf(tone) >= 0 ? tone : "neutral";
  if (onClick) {
    return h("button", Object.assign({ type: "button", className: "cm-chip cm-st action " + t + (pressed ? " sel" : ""),
      "aria-pressed": pressed === undefined ? undefined : !!pressed, onClick, disabled, style }, rest), children);
  }
  return h("span", Object.assign({ className: "cm-chip " + t, style }, rest), children);
}
Chip.tones = TONES;

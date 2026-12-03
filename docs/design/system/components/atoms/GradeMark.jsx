import React from "react";

/* A number whose grade is part of its meaning: a batting average, an economy rate, a training rating.
   Two forms, closed:
   - pill: the number on a solid fill, g1 mint, g2 lime, g3 olive, g4 the raised neutral. The grade is
     read twice, by colour and by the value. At most THREE pill columns in a table; a fourth turns the
     table into confetti.
   - figure: no fill; the grade is the number's colour, for a dense table (P2-07).
   `grade` is 1 to 4, or high, mid, low, poor; with no grade (or "none") it is the plain figure, in the row's own
   weight (regular, P2-09): at 600 it was the g3 figure exactly, so an ungraded value read as a low one.

   GradePill and GradedFigure merged here (decision 2, 2026-10-29). Their props are still read:
   GradePill's children and `grade`, GradedFigure's `value`, `band`, `figure` and `width`. */
const NAMED = { high: 1, mid: 2, low: 3, poor: 4 };

export function GradeMark({ grade, band, variant, figure, value, width, children, style, ...rest }) {
  const h = React.createElement;
  const raw = grade != null ? grade : band;
  const g = NAMED[raw] || Number(String(raw == null ? "" : raw).replace(/^g/, "")) || 0;
  const form = variant || (figure ? "figure" : "pill");
  const body = children != null ? children : value;
  const graded = g >= 1 && g <= 4;
  /* Motion: a mark whose figure changes rings in the accent once, fading over --duration-linger (a pill), or flashes its
     figure (a figure or a plain mark); the new figure is drawn at once. A body that is a part never flashes. */
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const n = Motion.useChanged(typeof body === "string" || typeof body === "number" ? body : null);
  const flash = n ? (graded && form !== "figure" ? " cm-pillflash-" : " cm-flash-") + (n % 2) : "";
  if (graded && form !== "figure") return h("span", Object.assign({ className: "cm-pill g" + g + flash, style: Object.assign({}, width ? { minWidth: width } : null, style) }, rest), body);
  if (graded) return h("span", Object.assign({ className: "cm-gfig g" + g + flash, style }, rest), body);
  return h("span", Object.assign({ className: "cm-gmark plain" + flash, style }, rest), body);
}
GradeMark.variants = ["pill", "figure"];
GradeMark.grades = ["high", "mid", "low", "poor"];

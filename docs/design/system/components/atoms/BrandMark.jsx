import React from "react";

/* The brand's mark, an atom (X-04's ball and seam; published for career setup, U1, 2026-11-03): a disc in the
   accent, the seam in the accent's ink, turned 24 degrees and clipped to the disc. 64px and up it is stitched
   (ridge 3.2, stitches 1.5); below, the ridge alone (7 units, 9 at 16px), because stitches that small are
   noise. Colour is the tokens'; the consumer gives the size only. It is a ball, not a badge: never in a
   tile. HeaderBand's brand form composes it at 28px; the Wordmark's lockup is its own drawing. */
const RIDGE = "M-4 40Q32 22 68 40";
const STITCHES = "M-0.33 41.12L2.34 44.51M-2.52 36.4L-3.39 32.17M4.66 38.98L7.13 42.52M2.76 34.14L2.16 29.86M9.65 37.19L11.89 40.89M8.06 32.24L7.73 27.94M14.63 35.77L16.62 39.6M13.37 30.73L13.32 26.41M19.6 34.71L21.32 38.67M18.69 29.59L18.93 25.28M24.56 34L26 38.07M24.01 28.83L24.56 24.55M29.52 33.64L30.67 37.81M29.34 28.45L30.19 24.21M34.48 33.64L35.33 37.88M34.66 28.45L35.81 24.29M39.44 34L39.98 38.28M39.99 28.83L41.43 24.76M44.4 34.71L44.65 39.02M45.31 29.59L47.04 25.63M49.37 35.77L49.32 40.09M50.63 30.73L52.62 26.9M54.35 37.19L54.01 41.5M55.94 32.24L58.18 28.55M59.34 38.98L58.73 43.25M61.24 34.14L63.7 30.59M64.33 41.12L63.47 45.35M66.52 36.4L69.2 33.01";
export function BrandMark({ size = 28, label, style, ...rest }) {
  const h = React.createElement;
  const clip = "cm-mark-" + React.useId().replace(/[^A-Za-z0-9_-]/g, "");
  const stitched = size >= 64;
  const ridge = stitched ? 3.2 : size <= 16 ? 9 : 7;
  return h("svg", Object.assign({ width: size, height: size, viewBox: "0 0 64 64", role: label ? "img" : undefined, "aria-label": label, "aria-hidden": label ? undefined : "true", style }, rest),
    h("defs", null, h("clipPath", { id: clip }, h("circle", { cx: 32, cy: 32, r: 30 }))),
    h("circle", { cx: 32, cy: 32, r: 30, fill: "var(--accent)" }),
    h("g", { clipPath: "url(#" + clip + ")", transform: "rotate(-24 32 32)" },
      h("path", { d: RIDGE, fill: "none", stroke: "var(--text-on-accent)", strokeWidth: ridge, strokeLinecap: "round" }),
      stitched ? h("path", { d: STITCHES, fill: "none", stroke: "var(--text-on-accent)", strokeWidth: 1.5, strokeLinecap: "round" }) : null));
}

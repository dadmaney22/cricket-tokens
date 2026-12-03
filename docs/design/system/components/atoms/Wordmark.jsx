import React from "react";

/* The Total Cricket wordmark, an atom: the name in the display face cut horizontally through the x-height, each half
   moved 3.5% of the type size away from the cut, and the gap stitched in the accent, a ridge line and a row of
   slanted stitches. It is drawn, never typed, so it cannot be restyled into a heading; in running text and the
   header band the name is plain display text (a stitched word under 32px tall is noise).

   The geometry is the Wordmark card's, in a 1000 by 190 box: the name set at 200 and stretched to the box's width,
   the cut at y 160 (54 above the baseline, 0.27 of the size), each half 7 off it, the ridge 1.4 wide and 118
   stitches at 1.8, each a slanted pair either side of the ridge. WordmarkControl in the app draws the same
   proportions. Below 32px tall the stitches go and the ridge carries the seam alone, at least a pixel wide.

   The consumer gives the height; the width follows (1000 : 190). Colour is the tokens' (`--text-primary` for the
   letters, `--accent` for the seam). The lockup, the mark then the name at the mark's height with a gap of a quarter
   of the mark, is a row of BrandMark and this part, composed by the caller. `label` is the image's name, "Total
   Cricket"; null makes it decoration beside text that already says it. */
const BOX = { width: 1000, height: 190, top: 50 };
const CUT = 160;
const STITCH_COUNT = 118;

/* Motion (docs/pm/motion-direction.md, "Launch wordmark"): `intro` plays the launch once, on the front door: the name's
   halves start together and part to their places as the mark settles (--duration-ceremony, the settle curve). Any key
   or click shows it settled. Whether it plays is the screen's (once per launch); the part only plays it. Reduced motion:
   the wordmark drawn still. */
export function Wordmark({ height = 64, label = "Total Cricket", intro, style, ...rest }) {
  const h = React.createElement;
  const [settled, setSettled] = React.useState(false);
  React.useEffect(() => {
    if (!intro || settled) return undefined;
    const done = () => setSettled(true);
    document.addEventListener("keydown", done, true);
    document.addEventListener("pointerdown", done, true);
    return () => { document.removeEventListener("keydown", done, true); document.removeEventListener("pointerdown", done, true); };
  }, [intro, settled]);
  const id = "cm-wm-" + React.useId().replace(/[^A-Za-z0-9_-]/g, "");
  const width = (height * BOX.width) / BOX.height;
  const stitched = height >= 32;
  // Without stitches the ridge is never thinner than a pixel on the screen: 1000 units are `width` pixels wide.
  const ridge = stitched ? 1.4 : Math.max(1.4, BOX.width / width);
  const pitch = BOX.width / STITCH_COUNT;
  let stitches = "";
  for (let i = 0; i < STITCH_COUNT; i++) {
    const x = (i + 0.5) * pitch;
    stitches += "M" + x.toFixed(2) + " 161.6L" + (x + 2.4).toFixed(2) + " 166M" + x.toFixed(2) + " 158.4L" + (x + 2.4).toFixed(2) + " 154";
  }
  const name = (clip, shift) => h("g", { className: "half", transform: "translate(0," + shift + ")" },
    h("text", { x: 0, y: 214, textLength: BOX.width, lengthAdjust: "spacingAndGlyphs", fill: "var(--text-primary)", clipPath: "url(#" + clip + ")",
      style: { fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 200 } }, "Total Cricket"));
  return h("svg", Object.assign({ width, height, viewBox: "0 " + BOX.top + " " + BOX.width + " " + BOX.height, role: label ? "img" : undefined,
    "aria-label": label || undefined, "aria-hidden": label ? undefined : "true", className: intro && !settled ? "cm-wm intro" : "cm-wm", style: Object.assign({ display: "block" }, style) }, rest),
    h("defs", null,
      h("clipPath", { id: id + "t" }, h("rect", { x: -20, y: 0, width: BOX.width + 40, height: CUT })),
      h("clipPath", { id: id + "b" }, h("rect", { x: -20, y: CUT, width: BOX.width + 40, height: 120 }))),
    name(id + "t", -7),
    name(id + "b", 7),
    h("path", { d: "M0 " + CUT + "Q500 " + CUT + " " + BOX.width + " " + CUT, fill: "none", stroke: "var(--accent)", strokeWidth: ridge }),
    stitched ? h("path", { d: stitches, fill: "none", stroke: "var(--accent)", strokeWidth: 1.8, strokeLinecap: "round" }) : null);
}

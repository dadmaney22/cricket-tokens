import React from "react";

/* The stars are gold (--rating-fill) on a grey track, as the concept draws them.

   ABILITY STARS — the honest face of an uncertain estimate, 0–5 in half steps.

   Football Manager shows a player's Dribbling as 18 AND his ability as four stars on
   the same screen. If you know it is 18 the stars add nothing; if the stars are the
   honest summary the 18 is a fiction. FM carries both because its uncertainty model is
   weaker than its display.

   Ours runs the other way. ScoutingModel gives every attribute up to ±3 displayed
   points of deterministic error, narrowing across four ScoutingLevels — so the SAME
   control is honest at every knowledge level. THE UNCERTAINTY IS THE DESIGN.

   `potential` draws an EXTENSION beyond what he has shown, never a second rating:
   Player.Potential is hidden by design and is never resolved to a point, so it is a
   span. Solid is what he has shown; OUTLINED is what he might become (U3, 2026-11-03).
   The span was a faded fill, 1.9:1 against the track (1.5 light), so where it ended
   was barely seen (U5's N8). An outline in the full gold meets the panel at 9.3:1 along
   the star's edge, so the span's end is a shape and a contrast, not a tint; solid against
   outlined is filled against hollow, which survives greyscale.

   The accessible label is the number the sighted user was deliberately not given.
   That is a real tension and it is resolved in favour of parity — a star rating with
   no accessible name is ONLY a picture.

   `size` is a pixel number or a CSS length, so a token can be passed: size="var(--icon-size)". A number also goes on the
   star as its width and height attributes; a length only as style, since an attribute cannot hold a var(). */

const star = "M8 1.4l2 4.2 4.6.6-3.4 3.2.9 4.6L8 11.8 3.9 14l.9-4.6L1.4 6.2 6 5.6z";

/* A star never shrinks (X-34, 2026-11-03): the outlined and solid rows sit in boxes clipped to a share of the
   width, and a flex row in a narrower box squeezed its stars to fit, so the overlays drew small stars between
   the track's in a browser. Each star is flex: none; the clip, not the row, decides how much shows. */
function Row({ size, outline }) {
  const h = React.createElement;
  return h("span", { style: { display: "flex", gap: 2 } },
    [0, 1, 2, 3, 4].map((i) => h("svg", Object.assign({ key: i, viewBox: "0 0 16 16", "aria-hidden": "true", style: { display: "block", flex: "none", overflow: "visible", width: size, height: size } }, typeof size === "number" ? { width: size, height: size } : {}),
      h("path", outline
        ? { d: star, fill: "none", stroke: "currentColor", strokeWidth: 1.3, strokeLinejoin: "round" }
        : { d: star, fill: "currentColor" }))));
}

export function StarRating({ value = 0, potential, size = 14, label, style, ...rest }) {
  const h = React.createElement;
  const pct = `${Math.max(0, Math.min(1, value)) * 100}%`;
  const may = potential != null ? `${Math.max(0, Math.min(1, potential)) * 100}%` : null;
  const stars = (Math.round(value * 10) / 2).toFixed(1).replace(/\.0$/, "");
  const clip = { position: "absolute", inset: 0, overflow: "hidden", whiteSpace: "nowrap", color: "var(--rating-fill)" };

  return h("span", Object.assign({
    role: "img",
    "aria-label": label || (may ? `Between ${stars} and ${Math.round(potential * 10) / 2} stars` : `${stars} stars out of five`),
    style: Object.assign({ position: "relative", display: "inline-block", height: size, lineHeight: 0, verticalAlign: "middle" }, style),
  }, rest),
    h("span", { style: { color: "var(--rating-track)" } }, h(Row, { size })),
    may ? h("span", { style: Object.assign({}, clip, { width: may }) }, h(Row, { size, outline: true })) : null,
    h("span", { style: Object.assign({}, clip, { width: pct }) }, h(Row, { size })));
}

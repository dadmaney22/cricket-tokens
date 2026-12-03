import React from "react";

/* A five-cell state meter: stamina, rhythm, settled, confidence. Cells are 9x12 with a 2px gap and a
   2px corner. The fill colour is the state (mint good, blue neutral, orange tiring, red bad) AND a word
   follows the cells, so colour is never alone. `micro` (class `is-micro`): the label in the micro style and the word in text
   colour, as on the live cards. `small` (class `is-small`): 6x10 cells and a caption word, for a table cell (the team sheet's
   condition column). `mute`: the cells and the word in the muted ink, for a value that is not the
   player's own but follows the team's (Tactics' Overview, board 8: "Grey follows the team").
   `shape="dots"` draws the cells as round dots with a wider gap, the same fill and tone inks (the user's decision,
   2026-11-23: "Gauge = Dots", an alternative to the cells, board Aerial25D); "cells" stays the default. */
const TONES = { ok: "var(--accent)", info: "var(--info)", warn: "var(--warning)", neg: "var(--negative)", mute: "var(--text-muted)" };
export function SegmentGauge({ label, value = 0, max = 5, tone = "ok", word, micro, small, shape = "cells", style, ...rest }) {
  const h = React.createElement;
  const c = TONES[tone] || TONES.ok;
  const cells = [];
  for (let k = 0; k < max; k++) cells.push(h("i", { key: k, style: k < value ? { background: c } : undefined }));
  return h("span", Object.assign({ className: "cm-gauge" + (micro ? " is-micro" : "") + (small ? " is-small" : "") + (shape === "dots" ? " dots" : ""), style, role: "img", "aria-label": (label || "") + " " + value + " of " + max + (word ? ", " + word : "") }, rest),
    micro && label ? h("span", { className: "cm-mlab" }, label) : small ? null : label,
    h("span", { className: "cells" }, cells),
    word ? h("b", { style: small ? (tone === "neg" ? { color: c } : undefined) : { color: c } }, word) : null);
}

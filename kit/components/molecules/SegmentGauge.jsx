import React from "react";

/* A five-cell state meter: stamina, rhythm, settled, confidence. Cells are 9x12 with a 2px gap and a
   2px corner. The fill colour is the state (mint good, blue neutral, orange tiring, red bad) AND a word
   follows the cells, so colour is never alone. `micro`: the label in the micro style and the word in text
   colour, as on the live cards. `small`: 6x10 cells and a caption word, for a table cell (the team sheet's
   condition column). `mute`: the cells and the word in the muted ink, for a value that is not the
   player's own but follows the team's (Tactics' Overview, board 8: "Grey follows the team"). */
const TONES = { ok: "var(--accent)", info: "var(--info)", warn: "var(--warning)", neg: "var(--negative)", mute: "var(--text-muted)" };
export function SegmentGauge({ label, value = 0, max = 5, tone = "ok", word, micro, small, style, ...rest }) {
  const h = React.createElement;
  const c = TONES[tone] || TONES.ok;
  const cells = [];
  for (let k = 0; k < max; k++) cells.push(h("i", { key: k, style: k < value ? { background: c } : undefined }));
  return h("span", Object.assign({ className: "cm-gauge" + (micro ? " micro" : "") + (small ? " small" : ""), style, role: "img", "aria-label": (label || "") + " " + value + " of " + max + (word ? ", " + word : "") }, rest),
    micro && label ? h("span", { className: "cm-mlab" }, label) : small ? null : label,
    h("span", { className: "cells" }, cells),
    word ? h("b", { style: small ? (tone === "neg" ? { color: c } : undefined) : { color: c } }, word) : null);
}

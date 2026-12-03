import React from "react";

/* Where a plan aims, small enough for a table cell: AimPitch's five lines by six lengths (wide outside
   off, outside off, fourth stump, stumps, leg side; full toss, yorker, full, good length, back of a
   length, short) on the pitch colour, with the chosen cell in the accent. It is the same grid as the
   picture it summarises (the user's decision of 2026-10-30 made AimPitch the engine's five by six), so a
   fourth-stump yorker is drawn where it is, not rounded into a three by three. Off is on the left, as
   AimPitch draws it for a right-hander. `big` is the card size; `dim` greys it where the plan follows
   the team. It is a picture of a plan, so it always has a label for anyone who cannot see it. */
const COLS = ["wide outside off", "outside off", "fourth stump", "at the stumps", "leg side"];
const ROWS = ["full toss", "yorker", "full", "good length", "back of a length", "short"];
export function AimGrid({ cell, big, dim, label, style, ...rest }) {
  const h = React.createElement;
  const cells = [];
  for (let r = 0; r < ROWS.length; r++) for (let c = 0; c < COLS.length; c++)
    cells.push(h("i", { key: r * COLS.length + c, className: cell && cell[0] === c && cell[1] === r ? "on" : undefined }));
  const name = label || (cell ? ROWS[cell[1]] + ", " + COLS[cell[0]] : "No aim set");
  return h("span", Object.assign({ className: "cm-maim" + (big ? " big" : "") + (dim ? " dim" : ""), role: "img", "aria-label": name, title: name, style }, rest), cells);
}

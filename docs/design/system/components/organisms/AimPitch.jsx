import React from "react";

/* Where to bowl at a batter: the pitch end-on as a grid of the game's five lines (across) by its six
   lengths (down), so every plan a bowler can be given is drawn as it is and none is rounded to a
   neighbour (the user's decision, 2026-10-30; it was 3 by 3, which could not show a fourth-stump yorker).
   The lines are the batter's: wide outside off, outside off, fourth stump, stumps, leg side; their
   columns are not equal, because the stumps' column is the one under the stumps and the off-side
   corridors are narrow ones beside it, as a bowler's plan narrows them. The lengths run from the batter's
   end: full toss, yorker, full, good length, back of a length, short, each band in its length tint.

   Click a cell to aim; the chosen cell is mint with a mint outline. Below the pitch, two arrows pick over
   or round the wicket. The caption under it names the cell and the side in words, so the chosen cell is
   never colour alone. Keyboard: the thirty cells are an ARIA grid (aria-selected on the chosen one) with ONE tab stop, on the
   chosen cell (the first when none is chosen): Left and Right move across the lines as they are drawn (so a left-hander's
   mirrored pitch still moves the way the arrow points), Up and Down by length, Home and End to a row's ends, Ctrl+Home and
   Ctrl+End to the first and last cell, Enter or Space chooses. The two arrows under it are a radio group (over or round
   the wicket): one tab stop, the arrows choose. `hand` flips the batter's bat, and the lines with it, for a left-hander. `selected`
   null draws no cell chosen: the bowler's own choice. */
const LINES = ["Wide outside off", "Outside off", "Fourth stump", "Stumps", "Leg side"];
const LENGTHS = ["full toss", "yorker", "full", "good length", "back of a length", "short"];
const EDGES = [0, 0.16, 0.3, 0.42, 0.58, 1];
export function AimPitch({ selected = [2, 3], side = "round", hand = "RHB", onSelect, onSide, style, ...rest }) {
  const h = React.createElement;
  const { Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const W = 98, t = 18, bt = 112, wt = 52, wb = 92, ys = [t + 2, 30, 40, 55, 72, 90, bt];
  const xs = (f, y) => W / 2 + (f - 0.5) * (wt + (y - t) / (bt - t) * (wb - wt));
  const L = hand === "LHB", bx = W / 2 + (L ? -7 : 7), rot = L ? -28 : 28;
  const cellNav = Keyboard.useRoving({ selector: '[role="gridcell"]', columns: 5, flip: L }, {});
  const sideNav = Keyboard.useRoving({ selector: '[role="radio"]', orientation: "horizontal", wrap: true, follow: true }, {});
  /* The drawn column for a line: off is on the left for a right-hander, as the bowler sees it. */
  const col = (c) => L ? 4 - c : c;
  const edge = (c, right) => { const d = col(c); return L ? 1 - EDGES[right ? d : d + 1] : EDGES[right ? d + 1 : d]; };
  const fills = ["var(--length-yorker)", "var(--length-yorker)", "var(--length-full)", "var(--length-good)", "var(--length-short)", "var(--length-short)"];
  const rows = [];
  for (let r = 0; r < 6; r++) {
    const cells = [];
    for (let c = 0; c < 5; c++) {
      const on = !!selected && selected[0] === c && selected[1] === r, y1 = ys[r], y2 = ys[r + 1];
      const f1 = edge(c, false), f2 = edge(c, true);
      cells.push(h("polygon", { key: c + "-" + r, role: "gridcell", "aria-label": LINES[c] + ", " + LENGTHS[r], "aria-selected": on,
        onClick: () => onSelect && onSelect([c, r]),
        points: xs(f1, y1) + "," + y1 + " " + xs(f2, y1) + "," + y1 + " " + xs(f2, y2) + "," + y2 + " " + xs(f1, y2) + "," + y2,
        strokeWidth: on ? 1.6 : 0.6, style: { cursor: "pointer", fill: on ? "rgba(61,220,151,.75)" : fills[r], stroke: on ? "var(--accent)" : "rgba(16,23,29,.45)" } }));
    }
    rows.push(h("g", { key: r, role: "row" }, cells));
  }
  const arrows = [["over", W / 2 - 22], ["round", W / 2 + 22]].map((a) => {
    const on = side === a[0], ax = a[1];
    return h("g", { key: a[0], role: "radio", "aria-label": a[0] === "over" ? "Over the wicket" : "Round the wicket", "aria-checked": on, style: { cursor: "pointer" },
      onClick: () => onSide && onSide(a[0]) },
      h("rect", { x: ax - 12, y: "114", width: "24", height: "26", fill: "transparent" }),
      h("path", { d: "M" + ax + " 137V120M" + (ax - 4.5) + " 124.5L" + ax + " 120L" + (ax + 4.5) + " 124.5", fill: "none", strokeWidth: on ? 2 : 1.5, strokeLinecap: "round", strokeLinejoin: "round", style: { stroke: on ? "var(--accent)" : "rgba(170,183,193,.4)" } }));
  });
  return h("div", Object.assign({ style: Object.assign({ display: "grid", justifyItems: "center", gap: 6 }, style) }, rest),
    h("svg", { viewBox: "0 0 " + W + " 140", width: "98", height: "140", style: { display: "block" } },
      h("polygon", { points: xs(0, t) + "," + t + " " + xs(1, t) + "," + t + " " + xs(1, bt) + "," + bt + " " + xs(0, bt) + "," + bt, style: { fill: "var(--pitch-surface)" } }),
      h("g", Object.assign({ role: "grid", "aria-label": "Where to bowl" }, cellNav), rows),
      [0, 1, 2].map((i) => h("rect", { key: "s" + i, x: W / 2 - 5 + i * 5 - 1, y: "2", width: "2.2", height: "14", rx: "1", style: { fill: "var(--text-primary)" } })),
      h("g", { transform: "translate(" + bx + " 17) rotate(" + rot + ")", pointerEvents: "none" },
        h("rect", { x: "-1.3", y: "0", width: "2.6", height: "8", rx: "1.2", style: { fill: "var(--surface-panel)" } }),
        h("rect", { x: "-4.5", y: "7.5", width: "9", height: "19", rx: "2", strokeWidth: "1.2", style: { fill: "#E8D9AE", stroke: "var(--surface-panel)" } })),
      h("g", Object.assign({ role: "radiogroup", "aria-label": "Bowling from" }, sideNav), arrows),
      h("line", { x1: W / 2 - 18, x2: W / 2 + 18, y1: "118", y2: "118", strokeWidth: "1", style: { stroke: "rgba(234,240,244,.5)" } }),
      [0, 1, 2].map((i) => h("rect", { key: "b" + i, x: W / 2 - 5 + i * 5 - 1, y: "112", width: "2.2", height: "9", rx: "1", style: { fill: "rgba(234,240,244,.6)" } }))),
    h(Text, { role: "micro", tone: "secondary", style: { whiteSpace: "nowrap" } }, selected ? LINES[selected[0]] + ", " + LENGTHS[selected[1]] : "Bowler's choice"),
    h(Text, { role: "micro", tone: "accent", style: { whiteSpace: "nowrap" } }, h("b", null, side === "over" ? "Over" : "Round", " the wicket")));
}

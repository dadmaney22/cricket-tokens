import React from "react";

/* A player's name as every table and list writes it: an optional batting-order number, his role icon,
   the name, then his badges (captain, vice-captain, keeper, stand-in keeper, new ball first or second,
   twelfth man), and
   the on-strike dot. With `sub` it becomes two lines: name over a caption. Badges are marks with a label,
   never colour alone, and each is an image with its label as its name (an aria-label on a bare span is not
   allowed, and axe rates it serious); the captain's is a light square so it never blends into a selected row.
   A STAND-IN KEEPER (U3, 2026-11-03) is a man who is not a wicketkeeper keeping because no fit keeper is
   left in the pool: the same gloves in a dashed square in the secondary ink, a shape the real keeper's bare
   gloves do not have, labelled "Stand-in wicketkeeper". Wherever the keeper is marked, a stand-in says so.
   THE VICE-CAPTAIN (U8, 2026-11-03) is "VC" in a square outlined in the primary ink: the captain's square
   is filled, the twelfth man's is outlined in the faint border and the secondary ink, so the three read
   apart by fill and edge as well as by their letters. A side names one per format (P3-07). */
const BADGE = { captain: ["C", "Captain"], viceCaptain: ["VC", "Vice-captain"], keeper: [null, "Wicketkeeper"], standInKeeper: [null, "Stand-in wicketkeeper"], newBall1: ["1", "Opens the bowling"], newBall2: ["2", "Second new-ball bowler"], twelfth: ["12", "Twelfth man"] };
export function PlayerName({ name, sub, order, out, role, badges = [], onStrike, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const marks = badges.map((b) => {
    const d = BADGE[b] || [b, b];
    if (b === "keeper") return h("span", { key: b, className: "pb wk", title: d[1], role: "img", "aria-label": d[1] }, h(Icon, { name: "gloves", size: 13 }));
    if (b === "standInKeeper") return h("span", { key: b, className: "pb wk si", title: d[1], role: "img", "aria-label": d[1] }, h(Icon, { name: "gloves", size: 12 }));
    if (b === "newBall1" || b === "newBall2") return h("span", { key: b, className: "pb nb", title: d[1], role: "img", "aria-label": d[1] }, h(Icon, { name: "ball", size: 14 }), h("sub", null, d[0]));
    return h("span", { key: b, className: "pb " + (b === "captain" ? "cap" : b === "viceCaptain" ? "vc" : "tw"), title: d[1], role: "img", "aria-label": d[1] }, d[0]);
  });
  const line = h("span", { className: "pn-l" },
    order != null ? h("span", { className: "ord" + (out ? " off" : "") }, order) : null,
    role ? h(Icon, { name: role, size: 16, className: "ri" }) : null,
    h("b", null, name),
    marks.length ? h("span", { className: "pbs" }, marks) : null,
    onStrike ? h("span", { className: "cm-dot", role: "img", "aria-label": "On strike" }) : null);
  return h("span", Object.assign({ className: "cm-pname" + (sub ? " two" : "") + (out ? " out" : ""), style }, rest), line, sub ? h("small", null, sub) : null);
}

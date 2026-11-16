import React from "react";

/* The small outlined label: a status, a role, a fact. 4px corners, a 1px outline in its own colour,
   10.5px/600, and a leading mark. Five tones, closed: ok (a good state, mint), warm (needs watching),
   neg (a problem), info (neutral news), plain (a fact that is not a state: a hand, a role).

   The mark and the word carry the meaning together, so colour is never alone. `mark` is the shape:
   dot (the default), none (plain's default), or one of the four shapes the old StatusChip carried so a
   state survives red-green colour deficiency: square, triangle, diamond, star.

   The merges of 2026-10-29 (decision 2) end here:
   - StatusChip is a Tag with a shape: injured = neg + dot, doubt = warm + triangle, duty = info +
     diamond, deal = ok + square, good = ok + star.
   - FormatBadge is a plain-marked Tag in the format's tone: TEST ok, ODI info, T20 warm; the
     abbreviation is the word.
   `dot={false}` is the earlier way to say mark="none", still read. */
const TONES = ["plain", "ok", "warm", "neg", "info"];
const MARKS = ["dot", "none", "square", "triangle", "diamond", "star"];

export function Tag({ tone = "plain", mark, dot, children, style, ...rest }) {
  const h = React.createElement;
  const t = TONES.indexOf(tone) >= 0 ? tone : "plain";
  const m = MARKS.indexOf(mark) >= 0 ? mark : dot === false || t === "plain" ? "none" : "dot";
  return h("span", Object.assign({ className: "cm-tag " + t + " m-" + m, style }, rest), children);
}
Tag.tones = TONES;
Tag.marks = MARKS;

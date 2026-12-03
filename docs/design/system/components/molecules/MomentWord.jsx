import React from "react";

/* THE MOMENT WORD: "Four", "Six" or "Out" across the Sit back scene (the user's ruling R6: the word always, a card only
   where his settings say that moment stops play). It does not stop play and never takes a click.

   `sequence` rises with each word, so the same word twice still plays: the part is keyed on it and its animation runs
   again. It arrives over --duration-moment, stays for --duration-ceremony and goes; `fast` (play at x4) draws it at
   the smaller size and for half as long, as the motion direction says for fast simulation. Under reduced motion it
   appears in place and is removed after --duration-hold: it does not stay until the next ball (the review's R3).

   Tone is the outcome's own colour: `boundary` the accent, `wicket` the negative. It is decoration to a screen reader
   (the screen's line of commentary says what happened), so the frame hides it; the part itself carries no role. */
export function MomentWord({ children, sequence = 0, tone = "boundary", fast, style, ...rest }) {
  const h = React.createElement;
  if (!children) return null;
  return h("span", Object.assign({ key: sequence, className: "cm-word " + (tone === "wicket" ? "wkt" : "bnd") + (fast ? " fast" : ""), style }, rest), children);
}
MomentWord.tones = ["boundary", "wicket"];

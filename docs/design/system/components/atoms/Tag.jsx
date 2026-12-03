import React from "react";

/* The small label: a state, a reputation, a fact, a count. Six tones, closed, named for what they mean: neutral (a fact
   that is not a state: a hand, a role, a league position), accent (a good state, mint), positive (a good result: the same
   mint in the dark theme), negative (a problem), warning (needs watching), info (neutral news).

   NO CONTAINER (item 3 of the 2026-11-23 review, the user's decision: the outlined box read as AI-made and as a warning).
   The box, its corners, its fill and its glyph marks (star, diamond, triangle, square) are gone. A tag is text, 600, at the
   caption size, with no border, background or padding beyond its line. Three kinds, closed:
   - state (the default): a player's, a match's or an item's state. The kit line icon for the state (`icon`), then the
     word, both in the tone's ink: Injured (medic, negative), Doubt (alert, warning), On duty (plane, info), In form
     (trend, accent), Live (play, accent), Result (check, neutral), Blocks (alert, warning), Planned (clock, neutral). The
     icon is what keeps a state from resting on colour alone, the job the glyph marks did. A neutral tone is the
     secondary ink.
   - reputation: a manager's standing (career setup's background list and detail). The word alone in the tone's ink:
     Respected (accent), Unproven (info), Unknown (neutral, the secondary ink).
   - fact: the plain word in the primary ink, no icon, no colour: a format and like facts that are not states.

   Not part of that decision, and as they were until reviewed: the pill (`shape="pill"`), a filled pill with no outline
   for a fact that does not change (a format, a count, a position), and the action form (`onClick`, "+ 2 wickets in 5
   overs"), always the pill's shape, with the shared hover, focus and selection states; `pressed` selects it. `mark` and
   `dot` are no longer read. */
const TONES = ["neutral", "accent", "positive", "negative", "warning", "info"];
const SHAPES = ["plain", "pill"];
const KINDS = ["state", "reputation", "fact"];

export function Tag({ tone = "neutral", shape, kind = "state", icon, onClick, pressed, disabled, children, className, style, mark, dot, ...rest }) {
  const h = React.createElement;
  const { Icon } = window.CricketManagerDesignSystem_9ca33b;
  const t = TONES.indexOf(tone) >= 0 ? tone : "neutral";
  const pill = shape === "pill" || !!onClick;
  const k = KINDS.indexOf(kind) >= 0 ? kind : "state";
  const cls = "cm-tag " + t + (pill ? " pill" : " k-" + k) + (className ? " " + className : "");
  if (onClick) {
    return h("button", Object.assign({ type: "button", className: cls + " action cm-st" + (pressed ? " sel" : ""),
      "aria-pressed": pressed === undefined ? undefined : !!pressed, onClick, disabled, style }, rest), children);
  }
  const glyph = !pill && k === "state" && icon ? (typeof icon === "string" ? h(Icon, { name: icon, size: "small" }) : icon) : null;
  return h("span", Object.assign({ className: cls, style }, rest), glyph, children);
}
Tag.tones = TONES;
Tag.shapes = SHAPES;
Tag.kinds = KINDS;

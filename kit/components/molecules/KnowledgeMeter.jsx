import React from "react";

/* HOW WELL THIS PLAYER IS KNOWN AT ALL: four segments, one for each of ScoutingModel's levels, and the level's
   words beside them.

   It sits beside the stars and the ranges and explains them: the same control, the same player data, and only
   the knowledge differs. Watch him more and his ranges narrow on every screen.

   THE WORDS ARE THE GAME'S OWN (P3-06, 2026-11-03): ScoutingModel.Describe's four, Barely seen, Watched a few
   times, Seen enough to judge, Known inside out (U5-SPEC-20). Until then the meter carried five words of its own
   (Unknown, Glimpsed, Watched, Well watched, Known inside out) over four segments, none of them the game's, so a
   screen that used it would have said one thing where the profile's line said another. Four levels, four
   segments: `level` is 1 to 4 (ScoutingLevel's order plus one), filled from the left.

   The segments are ORDERED, NOT MEASURED: four steps of LevelOf, never a percentage of anything, so they are
   filled in the secondary ink and never in a colour that would grade the man. The words are always printed, in
   the secondary ink, because they are the only place the level is said and muted is never the only copy of a
   value; `note` replaces them with a sentence, and `false` hides them only where the same words stand beside
   it. The image is named in words, "Knowledge: Seen enough to judge, 3 of 4", and the printed words are not
   read a second time. Its look is `.cm-know` in bundle.css: the segments 13 by 5 at the tiny radius, 2 apart. */
const LEVELS = ["Barely seen", "Watched a few times", "Seen enough to judge", "Known inside out"];

export function KnowledgeMeter({ level = 1, note, style, ...rest }) {
  const h = React.createElement;
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const n = Math.max(1, Math.min(4, Math.round(level)));
  const word = LEVELS[n - 1];
  return h("span", Object.assign({ className: "cm-know", style }, rest),
    h("span", { className: "seg", role: "img", "aria-label": "Knowledge: " + word + ", " + n + " of 4" },
      [0, 1, 2, 3].map((i) => h("i", { key: i, className: i < n ? "on" : undefined }))),
    note !== false ? h(Text, { role: "micro", tone: "secondary", "aria-hidden": note ? undefined : "true" }, note || word) : null);
}
KnowledgeMeter.levels = LEVELS;

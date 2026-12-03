import React from "react";

/* One of the board's objectives (P2-04, U6, 2026-11-03): its importance as a Tag (word and shape), what is
   asked and where it is judged, and, once the board holds it, its status: an Icon shape, a word from a closed
   set, and the one fact it turns on ("1–1 with one Test to play"). Office › Board's objectives, the Overview's
   Board panel, the Season review, and JobOffer's expectations (with no status: an offer is not judged yet).

   The status is never colour alone: the shape and the word carry it, the tone only repeats it. A missed
   objective is a warning, never an error (RuleCheck's own rule: failing an objective is allowed), so Missed is
   the warning tone with its cross. Void (the series left the season) and To come are muted. A row is a
   `listitem`; put the rows in a `ul.cm-objectives`. Built from Tag, Icon and Text. */
const STATUS = {
  "To come": { icon: "clock", tone: "muted" },
  "On course": { icon: "trend", tone: "ok" },
  "In doubt": { icon: "alert", tone: "warn" },
  "Met": { icon: "check", tone: "ok" },
  "Missed": { icon: "x", tone: "warn" },
  "Void": { icon: "minus", tone: "muted" },
};
const IMPORTANCE = { "Required": { tone: "warning", mark: "triangle" }, "Expected": { tone: "info", mark: "diamond" }, "Hoped for": { tone: "neutral", mark: "none" } };
export function ObjectiveRow({ importance, tone, mark, text, where, status, fact, as = "li", style, ...rest }) {
  const h = React.createElement;
  const { Tag, Icon } = window.CricketManagerDesignSystem_9ca33b;
  const imp = IMPORTANCE[importance] || {};
  const st = status ? STATUS[status] || STATUS["To come"] : null;
  return h(as, Object.assign({ className: "cm-objective" + (st ? "" : " nostatus"), role: as === "li" ? undefined : "listitem", style }, rest),
    h(Tag, { tone: tone || imp.tone || "neutral", mark: mark || imp.mark }, importance),
    h("span", { className: "ob" }, h("b", null, text), where ? h("small", null, where) : null),
    st ? h("span", { className: "st " + st.tone },
      h("span", { className: "w" }, h(Icon, { name: st.icon, size: "small" }), h("b", null, status)),
      fact ? h("small", null, fact) : null) : null);
}
ObjectiveRow.statuses = Object.keys(STATUS);

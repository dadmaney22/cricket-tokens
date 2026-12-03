import React from "react";

/* How a position moved (P4-04, P4-05, records and rankings, U11, 2026-11-03): a side's or a man's place in a
   ranking since it was last looked at, and a place at the start and end of a season. Rankings print a Move column
   on every table (teams, batters, bowlers, all-rounders), the Season review a rank line per format (Test 4th to
   3rd), and a table's position can move wherever one is read after a match. It is one part so that it reads and
   is heard the same everywhere, and so a movement is never carried by colour.

   Two forms, closed:
   - `by`, a number of places: above zero up, below zero down, zero no change. The `up` or `down` chevron and the
     figure, unsigned, in the small role and the secondary ink; no change is an en dash. `fresh` (with no `by`) is
     a side or a man new to the table: the word "New". Heard "up 2", "down 1", "no change", "new".
   - `from` and `to`, two places in words ("4th", "3rd"): the first, the `right` chevron, the second. Heard
     "from 4th to 3rd".

   No colour of its own, deliberately: up is not mint and down is not red. A ranking moves after every match and a
   table of twelve would be a column of traffic lights; the chevron's direction and the words carry it, and a fall
   is a fact to read, not an alarm (U11-24: nothing about a ranking is a fanfare or an alert). The icon is the small
   size for a direction (the direction is the meaning) and the caret size between two places, in the secondary
   ink, so it reads beside a figure in a table row. Built from Icon and Text. */
const FORMS = ["by", "from-to"];

export function RankMove({ by, fresh, from, to, label, style, ...rest }) {
  const h = React.createElement;
  /* Motion: a move that changes flashes in the accent and fades back over --duration-linger; the new figure is drawn at once. */
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const changes = Motion.useChanged(by != null ? by : to != null ? to : null);
  const flash = changes ? " cm-flash-" + (changes % 2) : "";
  const { Icon, Text } = window.CricketManagerDesignSystem_9ca33b;
  if (from != null && to != null) {
    const name = label || "from " + from + " to " + to;
    return h("span", Object.assign({ className: "cm-rankmove fromto" + flash, role: "img", "aria-label": name, title: name, style }, rest),
      h(Text, { role: "small", tone: "secondary", "aria-hidden": true }, from),
      h(Icon, { name: "right", size: "caret" }),
      h(Text, { role: "small", tone: "primary", "aria-hidden": true }, to));
  }
  if (by == null) {
    const name = label || (fresh ? "new" : "no change");
    return h("span", Object.assign({ className: "cm-rankmove " + (fresh ? "fresh" : "none"), role: "img", "aria-label": name, title: name, style }, rest),
      h(Text, { role: "small", tone: "secondary", "aria-hidden": true }, fresh ? "New" : "–"));
  }
  const n = Number(by);
  const dir = n > 0 ? "up" : n < 0 ? "down" : "none";
  const name = label || (n === 0 ? "no change" : dir + " " + Math.abs(n));
  return h("span", Object.assign({ className: "cm-rankmove " + dir + flash, role: "img", "aria-label": name, title: name, style }, rest),
    n === 0 ? null : h(Icon, { name: dir, size: "small" }),
    h(Text, { role: "small", tone: "secondary", "aria-hidden": true }, n === 0 ? "–" : String(Math.abs(n))));
}
RankMove.forms = FORMS;

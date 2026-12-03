import React from "react";

/* The manager's diary as a grid of days (P2-02, the hub, U2, 2026-11-03): Hub › Calendar's month and, at
   two weeks, the Overview's fortnight. Seven columns from Monday, a row a week; each day its number and its
   events as pill Tags, each an Icon and a word, so a kind never rests on its colour:
   - match: the manager's own matches (accent, the ball);
   - deadline: the day a decision falls due (warning, the alert triangle). A deadline is drawn on its day,
     never as a countdown;
   - minor: a match of his that he does not take himself, the A side's (neutral);
   - training: a day his side trains (P3-01, U10, 2026-11-03): neutral, the dumbbell, the day's word and,
     on a nets day, its sessions ("Nets · 2", "Light"). The days are derived from the fixtures, never set;
   - recovery: the day after a match, no sessions (neutral, the bed);
   - press: the day of a press conference (P3-04, U9, 2026-11-03): neutral, the mic, "Press". The decision's
     own date is the inbox's; the grid shows the day it is held, as it shows a match's;
   - planned: a kind the game will have and does not yet (travel); the key names it Planned and the grid draws
     none.

   A day is `other` when it belongs to the month either side (faded), `today` (an accent ring inside the cell
   and "today" in words after its number), `selected` (the key fill: selection is a fill, never a ring).

   It is an ARIA grid: one tab stop, the selected day (or today) takes it. Keyboard (the authoring practices' grid): Left
   and Right move by day and stop at the week's ends, Up and Down by week, Home and End go to the week's first and last
   day, Ctrl+Home and Ctrl+End to the first and last day shown, Enter or Space selects the day. Page Up and Page Down
   are the screen's (it changes the month: the grid does not know the month, so it ignores the keys and the screen's
   own onKeyDown, passed as a prop, sees them first). Each day's accessible name is its date and its items in
   words ("Tuesday 2 June, deadline: squad for the 1st Test"), given as `label`; the Tags are hidden from the
   reader so nothing is said twice. Built from Text, Tag and Icon. */
const KINDS = { match: ["accent", "ball"], deadline: ["warning", "alert"], minor: ["neutral", "ball"], training: ["neutral", "dumb"], recovery: ["neutral", "bed"], press: ["neutral", "mic"] };
const WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarGrid({ days = [], label, weekdays = WEEK, onSelect, style, ...rest }) {
  const h = React.createElement;
  const { Text, Tag, Icon, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="gridcell"]', columns: 7, fallback: ".today" }, rest);
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  const cell = (d, i) => h("div", {
    key: i, role: "gridcell", "aria-selected": !!d.selected, "aria-label": d.label,
    className: "c" + (d.other ? " other" : "") + (d.today ? " today" : "") + (d.selected ? " sel" : ""),
    onClick: onSelect ? () => onSelect(d, i) : undefined
  },
    h(Text, { role: "caption", tone: d.today ? "accent" : "muted" }, d.today ? d.day + ", today" : d.day),
    (d.events || []).map((ev, k) => {
      const kind = KINDS[ev.kind] || KINDS.minor;
      return h(Tag, { key: k, shape: "pill", tone: kind[0], "aria-hidden": true }, h(Icon, { name: ev.icon || kind[1], size: "caret" }), ev.label);
    }));
  return h("div", Object.assign({ className: "cm-calgrid", role: "grid", "aria-label": label, style }, rest, nav),
    h("div", { role: "row", className: "hd" }, weekdays.map(w => h("div", { key: w, role: "columnheader" }, h(Text, { role: "label" }, w)))),
    weeks.map((w, r) => h("div", { key: r, role: "row", className: "wk" }, w.map((d, c) => cell(d, r * 7 + c)))));
}
CalendarGrid.kinds = ["match", "deadline", "minor", "training", "recovery", "press"];

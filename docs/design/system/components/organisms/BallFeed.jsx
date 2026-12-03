import React from "react";

/* The balls of an over (or of a match), newest first: the over and ball, a Pip, and the commentary line.
   Each row is the Button atom's row, which selects the ball for Hawk-Eye; the selected row is a row's
   selection (the key fill, with no edge bar). A wicket keeps its own tint, a fact about the ball rather than
   a state of the row. A summary row closes an over. The balls are data and the feed owns the one
   selection, so it is a bound list: a listbox, each ball the row's option form (aria-selected). The keyboard is the listbox pattern's: one tab stop (the
   selected ball, else the first), Up and Down move along the balls, Home and End go to the ends, Enter or Space picks
   the ball in focus; overs, events and face-offs are skipped.

   Two more kinds of entry sit in the feed in order with the balls (P2-08, 2026-11-02), neither selectable:

   An `event` is something that happened between balls: { over, event: { icon, title, text } }, the Icon atom
   in the pip's place, the title in 600 and one fact after it, on the raised step: "Bowling change · Chris
   Woakes, Pavilion End", "Field change", "New ball", "New batter", "Declared", and the situation alerts
   ("One for five", "Hat-trick ball") that the ScoreBand's tag also carries.

   A `matchup` is a face-off under the event that made it (a bowling change, a new batter): { matchup: {
   bowler, batter, figures, label, note } }. `bowler` and `batter` are { name, initials, team, line }: two
   PlayerCard heads facing each other, each its initials in the PlayerCard's ring and its side's wash from
   its own edge, the name in the display face and one line of facts ("Right arm · Fast-medium · 8-2-21-2").
   `figures` are PlayerCard's figure strip, [{ label, value }], one figure a cell: this match between the two.
   `label` names what the figures are ("This match"); `note` is the line beside it, the batter's approach or
   the plan against him, as a PlanSource.

   A ball's action (review item 20, 2026-11-23): a ball may carry `action: { label, icon }`, and the feed's
   `onAction(id)` is called when it is pressed. It is the IconButton atom, quiet and regular (the target size
   and the focus ring are the atom's), the play icon unless `icon` names another, at the row's end, and
   `label` is its name ("Replay ball 12.3"), because an icon never carries meaning alone. An option may hold
   no control of its own, so a feed with any action is not a listbox: it is a grid of two columns, each ball
   a row whose first cell is the ball (the row Button, pressed when selected, if the feed selects; plain
   text if it does not) and whose second is its action, siblings and never nested. Overs, events and
   face-offs are rows of one cell. The keyboard is the grid's: still one tab stop, Up and Down move along
   the balls in the same column, Left and Right between a ball and its action, Home and End to the row's
   ends, Ctrl+Home and Ctrl+End to the first and last. A feed with no action is drawn and behaves exactly as
   before. */
const ITEM = "button.b, button.act";
const rowOf = (el) => el.closest('[role="row"]');
const colOf = (el) => (el.classList.contains("act") ? 1 : 0);
/* The grid's walk over the focusable items in reading order (a ball's button, then its action). */
function gridStep(list, from, k, e) {
  const row = rowOf(list[from]), col = colOf(list[from]);
  const inRow = (r, c) => list.findIndex((el) => rowOf(el) === r && colOf(el) === c);
  if (k === "ArrowLeft" || k === "ArrowRight") { const i = inRow(row, k === "ArrowRight" ? 1 : 0); return i < 0 ? from : i; }
  if (k === "Home" || k === "End") {
    if (e && e.ctrlKey) return k === "Home" ? 0 : list.length - 1;
    const first = list.findIndex((el) => rowOf(el) === row);
    let last = first;
    while (last + 1 < list.length && rowOf(list[last + 1]) === row) last++;
    return k === "Home" ? first : last;
  }
  if (k === "ArrowDown" || k === "ArrowUp") {
    const d = k === "ArrowDown" ? 1 : -1;
    let i = from + d;
    while (i >= 0 && i < list.length && rowOf(list[i]) === row) i += d;
    if (i < 0 || i >= list.length) return from;
    const same = inRow(rowOf(list[i]), col);
    return same < 0 ? i : same;
  }
  return undefined;
}
/* MOTION (docs/pm/motion-direction.md, "A new ball in the commentary"): a ball that arrives drops in at the top
   (--motion-rise over --duration-enter); a four, a six or a wicket also gets the sweep, a wash of its colour across the
   row that fades to the row's resting tint over --duration-linger. A ball is followed by its `id`, so the rows below a
   new one are not new. Times run by --motion-scale; while the match is simulated quickly the sweep is dropped and rows
   simply arrive. Reduced motion: the row in place with its resting tint and coloured pip. */
export function BallFeed({ balls = [], value, onSelect, onAction, style, ...rest }) {
  const h = React.createElement;
  const { Button, IconButton, Pip, Icon, Text, Keyboard, Motion } = window.CricketManagerDesignSystem_9ca33b;
  const keyOf = (b, i) => (b && b.id != null ? "b:" + b.id : "i:" + i);
  const keys = balls.map(keyOf);
  const arrived = Motion.useArrivals(keys);
  const fresh = (b, i) => {
    if (!arrived(keys[i])) return "";
    const kind = b.outcome === "wicket" ? " cm-sweep-wkt" : b.outcome === "boundary" ? " cm-sweep-bnd" : "";
    return " cm-arrive" + kind;
  };
  const acts = balls.some((b) => b && b.action);
  const nav = Keyboard.useRoving(acts ? { selector: ITEM, orientation: "vertical", step: gridStep } : { selector: '[role="option"]', orientation: "vertical" }, rest);
  const head = (p, end) => h("div", { className: "p" + (end ? " r" : ""), style: { "--team-color": "var(--team-" + String(p.team || "pak").toLowerCase() + ")" } },
    end ? null : h("span", { className: "cm-ph" }, p.initials),
    h("div", { style: { minWidth: 0 } }, h("div", { className: "n" }, p.name), p.line ? h("div", { className: "s" }, p.line) : null),
    end ? h("span", { className: "cm-ph" }, p.initials) : null);
  const ball = (b) => [h("span", { key: "o", className: "o" }, b.over), h(Pip, { key: "p", outcome: b.outcome || "dot", small: true }, b.label), h("span", { key: "t" }, b.text)];
  const entry = (b, i) => b.summary
      ? h("div", { key: keys[i], className: "sum" + fresh(b, i) }, b.summary)
      : b.event
      ? h("div", { key: keys[i], className: "ev" + fresh(b, i) }, h("span", { className: "o" }, b.over), h(Icon, { name: b.event.icon || "dots", size: 14 }),
          h("span", null, h("b", null, b.event.title), b.event.text ? ": " + b.event.text : null))
      : b.matchup
      ? h("div", { key: keys[i], className: "cm-faceoff", role: "group", "aria-label": b.matchup.bowler.name + " against " + b.matchup.batter.name + (b.matchup.label ? ", " + b.matchup.label : "") },
          h("div", { className: "hd" }, head(b.matchup.bowler, false), h("span", { className: "v" }, "v"), head(b.matchup.batter, true)),
          b.matchup.figures && b.matchup.figures.length ? h("div", { className: "cm-figs" }, b.matchup.figures.map((f, k) =>
            h("div", { key: k }, h("span", { className: "cm-mlab" }, f.label), h("b", null, f.value)))) : null,
          b.matchup.label || b.matchup.note ? h("div", { className: "ft" }, b.matchup.label ? h(Text, { role: "label", tone: "muted" }, b.matchup.label) : h("span"), b.matchup.note || null) : null)
      : h(Button, { key: keys[i], variant: "row", option: true, className: "b" + (b.outcome === "wicket" ? " wk" : "") + fresh(b, i), selected: b.id === value,
          onClick: onSelect ? () => onSelect(b.id) : undefined }, ball(b));
  if (!acts) return h("div", Object.assign({ className: "cm-feed", role: "listbox", "aria-label": "Balls", style }, rest, nav), balls.map(entry));
  /* The grid: a ball is a row of two cells; anything else is a row of one, holding what the listbox would draw. */
  const cell = (key, className, kids) => h("div", { key, role: "gridcell", className }, kids);
  return h("div", Object.assign({ className: "cm-feed grid", role: "grid", "aria-label": "Balls", style }, rest, nav),
    balls.map((b, i) => b.summary || b.event || b.matchup
      ? h("div", { key: keys[i], role: "row", className: "cm-feedline" }, cell("c", null, entry(b, i)))
      : h("div", { key: keys[i], role: "row", className: "cm-ballrow" + (b.outcome === "wicket" ? " wk" : "") + fresh(b, i) },
          cell("b", null, onSelect
            ? h(Button, { variant: "row", className: "b", selected: b.id === value, onClick: () => onSelect(b.id) }, ball(b))
            : h("div", { className: "bs" }, ball(b))),
          cell("a", "ac", b.action
            ? h(IconButton, { className: "act", icon: b.action.icon || "play", label: b.action.label, onClick: onAction ? () => onAction(b.id) : undefined })
            : null))));
}

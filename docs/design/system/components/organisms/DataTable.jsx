import React from "react";

/* THE WORKHORSE, drawn as a scorebook (review items 23 and 30, the user's option B, 2026-11-23): the head is a
   raised band over a strong rule, its labels in the display face, uppercase, every one in the primary ink (no
   column's head brighter or dimmer than another's, sorted or not: the caret says which is sorted); every
   figure column the same weight and size; no stripes, every row ruled in the border colour, hover on the raised
   step, and a selected row a fill, never an edge bar. `dense` keeps a smaller head (the caption size, still the
   display face) so a whole side fits 1280 x 720.

   `title` (with `mark.roundel`, a side's code) is what the first head cell says in place of the first column's
   label: the scorecard's "Batting" with the batting side's Roundel, "Bowling" with the fielding side's. A column
   may have an empty `label` and an `srLabel`, read by a screen reader only (the dismissal column: "How out").

   Columns are declared, not inferred: { key, label, align, width, numeric, sortable, wrap, note, strong, render }.
   `strong` sets the cell in the primary ink at the table size in 600, as a scorebook sets its names (board TableB).
   `numeric` right-aligns and takes tabular figures; `note` is a quiet caption column that clips, as the
   scorecard's "how out" does. `render(row, i)` returns anything; a player's name is a PlayerName.

   Rows may carry `state`: "strike" (the striker's row: the accent fading across it), "yet" (yet to bat:
   muted), "out" (out of the eleven: muted), "warn" and "neg" (the warning and negative row fills). A row
   with `divider` is a group heading across the table ("RESERVES"). A row with `collapsed` stands for rows the
   table has folded away, one muted line across it ("Nos. 1–2 and 6–11 hidden": the swap, board 7, keeps
   only the outgoing man's neighbours in view); it is not a selectable row. `dense` is the boards' 5px rows, for a
   table that must fit a whole side at 720. `totals` is the raised strip under a scorecard, over a strong rule:
   its items { label, value, note } on the left, divided by strong rules, never a dot ("Overs 4.0 | Run rate
   8.75"; "Extras 0 | Fall of wickets 1-0 (Alderton, 0.2)"), and an item marked `total` on the right, its value
   in the display face at the title size ("Total 35/1"). `caption` is the line under a table (Yet to bat). `stickyColumns` holds the first columns while a wide table
   scrolls sideways; `edge` runs the first and last cells to the card's edge.

   A column head is the Text atom's label (the accent when the table is sorted by it), with the Icon atom's
   caret for its direction.

   `groups` puts a label over a run of columns, [{ label, span }] in column order, spans adding up to the
   columns: "This match" over O, M, R, W, Econ. The group's label is a column head's own label style in a
   row above, with no rule under it; each labelled group from the second column on starts with a rule down
   the table, head to foot, in the border colour. So one figure keeps one column and a related run still reads
   as one (P2-08: the bowler and batter questions, 2026-11-02). A group with no label is a gap: no label, no
   rule.

   `reorder` makes an ordered list of the table (P3-06, 2026-11-03): the order IS the decision (the academy's
   winter places, a batting order), so each row carries its place and can move. A first column holds the
   Icon atom's grip, a pointer's drag handle, and the place as a figure; a last column holds two quiet
   IconButtons, Move up and Move down, named for the man ("Move Zain Abbas up"), the first row's up and the
   last row's down disabled with their reason. Alt+Up and Alt+Down on a row move it. Dragging is never
   required (WCAG 2.5.7): the buttons and the keys do everything the grip does. Every move is announced in a
   polite live region, "Zain Abbas, now 1st of 8", because a row that moves under a screen reader's cursor
   is otherwise silent. Dividers and collapsed lines take no place. `reorder.onMove(from, to)` gets places
   counted from 0 among the rows that have one; the screen owns the order and passes the rows back in it.

   MOTION (docs/pm/motion-direction.md, "Data tables"). A row is followed by its `id`, which a screen gives as the thing
   the row stands for (a player's id, never his place), so when a sort or a move changes the order each row glides from
   where it was to its new place over --duration-move (Motion.useFlip); a row a filter adds fades in, and one it removes
   goes at once. The new order is the page's at once: the glide only shows the way. The sort arrow turns rather than
   being redrawn. Selecting a row is colour only. Dragging a row in an ordered list lifts it, with a shadow and the
   accent outline, and the rows it passes slide aside to make room (a preview, kept here, of the move it will make); it
   settles where it is dropped, and only then is `reorder.onMove` called. A drag that ends anywhere else changes
   nothing. Under reduced motion the rows jump and the dragged row keeps its outline.

   Keyboard: a sortable column's head holds a button (the Button atom, drawn as the bare label), so Tab reaches it and Enter or
   Space sorts; the th keeps its click, so the whole head still works for a pointer, and carries aria-sort. Where rows can be
   selected (`onSelect`) or moved (`reorder`) they take the keyboard: the body is ONE tab stop, on the selected row (the focused
   one, else the first), Up and Down move to the next and previous row, Home and End to the first and last, Enter or Space
   selects the row in focus; Alt+Up and Alt+Down still move a row of an ordered list. A table with neither stays plain.

   THE HEADER STICKS, and AT MOST THREE COLUMNS CARRY A VISUAL ENCODING; this component will not enforce
   that, it needs a person looking at the screen. */
const STATE_FILL = { warn: "var(--warning-row-fill, #ff8a3d14)", neg: "var(--negative-row-fill, #ff5d6c1a)" };
const ORD = (n) => n + ((n % 100 >= 11 && n % 100 <= 13) ? "th" : ["th", "st", "nd", "rd"][n % 10] || "th");
const STRIKE = "linear-gradient(90deg, color-mix(in srgb, var(--accent) 16%, transparent), color-mix(in srgb, var(--accent) 3%, transparent) 65%, transparent)";
export function DataTable({ columns = [], rows = [], groups, selected, focused, onSelect, sort, onSort, zebra = false, dense, maxHeight, stickyColumns = 0, edge, totals, caption, reorder, title, mark, style, ...rest }) {
  const h = React.createElement;
  const { Icon, Text, IconButton, Button, Keyboard, Roundel } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: "tbody tr[data-row]", orientation: "vertical" }, rest);
  const [hover, setHover] = React.useState(null);
  const [said, setSaid] = React.useState("");
  const [drag, setDrag] = React.useState(null);
  const [over, setOver] = React.useState(null);
  const body = React.useRef(null);
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  Motion.useFlip(body, "tr[data-key]");
  /* The reorder form's places: each row that is a row (not a divider, not a collapsed line), counted from 0. */
  const origin = []; let nPlaces = 0;
  rows.forEach((r) => { origin.push(r.divider || r.collapsed ? -1 : nPlaces++); });
  /* While a row is dragged over another, the rows are shown as the drop would leave them: the room it makes. */
  let shown = rows;
  if (drag != null && over != null && drag !== over) {
    shown = rows.slice();
    const lifted = shown.splice(origin.indexOf(drag), 1)[0];
    shown.splice(origin.indexOf(over), 0, lifted);
  }
  const place = []; let counted = 0;
  shown.forEach((r) => { place.push(r.divider || r.collapsed ? -1 : counted++); });
  const originOf = (r) => origin[rows.indexOf(r)];
  const nameOf = (r) => (reorder && reorder.name ? reorder.name(r) : r.name || String(r.id ?? ""));
  const move = (from, to) => {
    if (!reorder || to < 0 || to >= nPlaces || from === to) return;
    const r = rows[origin.indexOf(from)];
    reorder.onMove && reorder.onMove(from, to);
    setSaid(nameOf(r) + ", now " + ORD(to + 1) + " of " + nPlaces);
  };
  const cols = reorder ? [{ key: "__ord", label: "#", width: 56 }].concat(columns, [{ key: "__mv", label: "Move", align: "right" }]) : columns;
  const isSel = (r, i) => (Array.isArray(selected) ? selected.includes(r.id ?? i) : selected === (r.id ?? i));
  const py = dense ? "5px" : "var(--cell-pad-y)";
  const lefts = []; let acc = 0;
  for (let k = 0; k < stickyColumns; k++) { lefts.push(acc); acc += typeof cols[k]?.width === "number" ? cols[k].width : 0; }
  const pad = (ci) => edge && ci === 0 ? py + " var(--cell-pad-x) " + py + " var(--pad-table-edge)" : edge && ci === cols.length - 1 ? py + " var(--pad-table-edge) " + py + " var(--cell-pad-x)" : py + " var(--cell-pad-x)";
  const stick = (ci, bg) => ci < stickyColumns ? { position: "sticky", left: lefts[ci], zIndex: 1, background: bg, boxShadow: ci === stickyColumns - 1 ? "inset -1px 0 0 var(--border)" : undefined } : {};
  const muted = (r) => r.state === "out" || r.state === "yet";
  const starts = new Set(); let at = 0;
  (groups || []).forEach((g) => { if (g.label && at > 0) starts.add(at); at += g.span || 1; });
  const rule = (ci) => starts.has(ci) ? { borderLeft: "var(--border-width) solid var(--border)" } : {};
  return h("div", Object.assign({ className: "cm-dt" + (dense ? " dense" : "") + (edge ? " edge" : ""), style: Object.assign({ minWidth: 0 }, style) }, rest, nav),
    h("div", { style: { overflow: "auto", maxHeight } },
    h("table", { style: { width: "100%", borderCollapse: "collapse", whiteSpace: stickyColumns ? "nowrap" : undefined } },
      h("thead", null, groups && groups.length ? h("tr", { className: "grp" }, groups.map((g, gi) => {
        let first = 0; for (let k = 0; k < gi; k++) first += groups[k].span || 1;
        return h("th", { key: "g" + gi, colSpan: g.span || 1, scope: g.label ? "colgroup" : undefined, className: "gh",
          style: Object.assign({ textAlign: "left", whiteSpace: "nowrap",
            paddingLeft: edge && first === 0 ? "var(--pad-table-edge)" : "var(--cell-pad-x)", paddingRight: "var(--cell-pad-x)" }, rule(first)) },
          g.label ? h(Text, { role: "label", tone: "secondary" }, g.label) : null);
      })) : null,
      h("tr", { className: "hr" }, cols.map((c, ci) => {
        const on = sort && sort.key === c.key;
        /* The first head cell may name the table ("Batting", with the side's Roundel); an empty label with an
           srLabel is read, not seen (the scorecard's dismissal column). */
        const words = ci === 0 && title != null
          ? h("span", { className: "ttl" }, mark && mark.roundel ? h(Roundel, { code: mark.roundel, size: "small", "aria-hidden": "true" }) : null, title)
          : !c.label && c.srLabel ? h("span", { className: "cm-sr" }, c.srLabel) : c.label;
        return h("th", { key: c.key, scope: "col", "aria-sort": on ? (sort.dir === "asc" ? "ascending" : "descending") : undefined,
          style: Object.assign({ position: "sticky", top: 0, zIndex: 1,
            textAlign: c.numeric || c.align === "right" ? "right" : c.align || "left",
            paddingLeft: edge && ci === 0 ? "var(--pad-table-edge)" : "var(--cell-pad-x)",
            paddingRight: edge && ci === cols.length - 1 ? "var(--pad-table-edge)" : "var(--cell-pad-x)",
            width: c.width, whiteSpace: "nowrap",
            cursor: c.sortable ? "pointer" : "default", userSelect: "none" },
            ci < stickyColumns ? { left: lefts[ci], zIndex: 2 } : {}, rule(ci)),
          onClick: c.sortable && onSort ? () => onSort(c.key) : undefined },
          c.sortable ? h(Button, { variant: "quiet", size: "small", className: "srtbtn" },
            h(Text, { role: "label", tone: "primary" }, words,
              h(Icon, { name: "down", size: "caret", className: "srt" + (on ? " on" : "") + (on && sort.dir === "asc" ? " asc" : "") })))
          : h(Text, { role: "label", tone: "primary" }, words));
      }))),
      h("tbody", { ref: body }, shown.map((r, i) => {
        const id = r.id ?? i;
        if (r.divider) return h("tr", { key: "div:" + id, className: "div" }, h("td", { colSpan: cols.length, style: { padding: edge ? "6px var(--pad-table-edge)" : "6px var(--cell-pad-x)" } }, r.divider));
        if (r.collapsed) return h("tr", { key: "gap:" + id, className: "gap" }, h("td", { colSpan: cols.length, style: { padding: edge ? py + " var(--pad-table-edge)" : py + " var(--cell-pad-x)" } }, h(Text, { role: "caption", tone: "muted" }, r.collapsed)));
        const sel = isSel(r, i), foc = focused === id;
        const bg = sel ? "var(--accent-selected-fill, #3ddc973d)" : r.state === "strike" ? STRIKE : STATE_FILL[r.state] || (hover === id ? "var(--surface-raised)" : zebra && i % 2 ? "var(--surface-sunken)" : "transparent");
        const at = place[i];
        const mine = originOf(r);
        const drags = reorder ? {
          onDragEnter: () => { if (drag != null) setOver(mine); },
          onDragOver: (e) => { if (drag != null) e.preventDefault(); },
          onDrop: (e) => { e.preventDefault(); if (drag != null) move(drag, over != null ? over : mine); setDrag(null); setOver(null); },
          onKeyDown: (e) => { if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) { e.preventDefault(); move(at, at + (e.key === "ArrowUp" ? -1 : 1)); } },
          className: drag === mine ? "dragging" : undefined } : {};
        return h("tr", Object.assign({ key: id, "data-key": String(id), "data-row": onSelect || reorder ? "" : undefined, onMouseEnter: () => setHover(id), onMouseLeave: () => setHover(null), onClick: onSelect ? () => onSelect(id, r) : undefined,
          "aria-selected": onSelect ? (sel ? "true" : "false") : undefined, "aria-current": r.state === "strike" ? "true" : undefined,
          style: { cursor: onSelect ? "pointer" : "default", background: bg,
            /* The focus ring is warm gold and drawn inside the row, deliberately not the accent: tabbing onto
               the row you are already on is the ordinary case, and two states in one colour makes "where am
               I" unanswerable exactly when a keyboard user needs it. */
            outline: foc ? "var(--focus-ring-width) solid var(--focus-ring)" : undefined, outlineOffset: foc ? "-2px" : undefined, transition: "var(--transition-control)" } }, drags),
          cols.map((c, ci) => h("td", { key: c.key, className: c.key === "__ord" ? "ord" : c.key === "__mv" ? "mv" : c.note ? "is-note" : c.strong ? "is-strong" : undefined, style: Object.assign({
            textAlign: c.numeric || c.align === "right" ? "right" : c.align || "left", padding: pad(ci),
            borderBottom: "var(--border-width) solid var(--border)",
            color: muted(r) ? "var(--text-muted)" : c.numeric || c.strong ? "var(--text-primary)" : "var(--text-secondary)",
            whiteSpace: c.wrap ? "normal" : "nowrap", verticalAlign: "middle" }, rule(ci),
            stick(ci, bg === "transparent" || r.state === "strike" ? "var(--surface-panel)" : "linear-gradient(" + bg + ", " + bg + "), var(--surface-panel)")) },
            c.key === "__ord" ? [
              h("span", { key: "g", className: "grip", draggable: true, "aria-hidden": "true", title: "Drag to reorder",
                onDragStart: (e) => { setDrag(mine); setOver(null); if (e.dataTransfer) { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", String(mine)); } },
                onDragEnd: () => { setDrag(null); setOver(null); } }, h(Icon, { name: "grip", size: "small" })),
              h("b", { key: "n" }, at + 1)]
            : c.key === "__mv" ? [
              h(IconButton, { key: "u", icon: "up", size: "small", label: at === 0 ? nameOf(r) + " is already first" : "Move " + nameOf(r) + " up", disabled: at === 0, onClick: (e) => { e.stopPropagation(); move(at, at - 1); } }),
              h(IconButton, { key: "d", icon: "down", size: "small", label: at === nPlaces - 1 ? nameOf(r) + " is already last" : "Move " + nameOf(r) + " down", disabled: at === nPlaces - 1, onClick: (e) => { e.stopPropagation(); move(at, at + 1); } })]
            : c.render ? c.render(r, i) : r[c.key])));
      })))),
    totals ? h("div", { className: "cm-dt-tot" + (edge ? " edge" : "") },
      h("span", { className: "its" }, totals.filter((t) => !t.total).map((t, i) => h("span", { key: i, className: "it" }, t.label, " ", t.parts
        // A run of figures each with its plain note, as a scorebook writes the fall of wickets: "1-0 (Alderton, 0.2), 2-93 (…)".
        ? h("span", { className: "pts" }, t.parts.map((p, j) => h(React.Fragment, { key: j }, j > 0 ? ", " : null, h("b", null, p.value), p.note ? " " + p.note : null)))
        : [h("b", { key: "v" }, t.value), t.note ? " " + t.note : null]))),
      totals.filter((t) => t.total).map((t, i) => h("span", { key: "t" + i, className: "tot" }, h("span", null, t.label), h("b", null, t.value)))) : null,
    caption ? h("div", { className: "cm-dt-cap" }, caption) : null,
    reorder ? h("div", { className: "cm-sr", role: "status", "aria-live": "polite" }, said) : null);
}

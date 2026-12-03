import React from "react";

/* What the header band's search finds (X-34, world browse and search, U5, 2026-11-03): the list that hangs under
   the open field, right-aligned to it so it never covers Continue. HeaderBand's `search.results` takes it.

   It carries the Popover's head (the user's U0-BUILD-1, 2026-11-03: the search popover keeps its titled head,
   and no head-less Popover goes into the system): `title`, "Search" unless told otherwise, in the mini-title face
   above a rule, drawn by the same rule in bundle.css as Popover's own head, so there is one Popover look. It has
   no close of its own, as a Popover given no onClose has none: the open field's close is the one close, and
   Escape closes the field and the results together. It is not built on Popover, because an organism is built
   only from the levels below it; it carries the head instead (X-34's U5-UI-15, which supersedes U5-UI-2). The
   ground is the Surface atom's overlay, which is Popover's (the overlay fill, the strong edge, the medium radius).

   Top to bottom:
   - the head: the title, as Popover's;
   - the kind row: the kind, a Segmented (All, Players, Sides, Competitions, Venues), and whatever narrows a kind
     (`filters`: Country and Role under Players), wrapping to a second line rather than scrolling sideways;
   - the list, one listbox the field controls (role="listbox", `id`): results grouped by kind in a fixed order,
     each group a role="group" named by its heading and its count ("Players (3)", "Players (143), showing 50").
     An empty group says None instead of vanishing. A `columns` group lays compact rows across (Every nation);
     `empty` puts an EmptyState above the groups when nothing matched ("No one called "ian bel" plays in this
     world"), and the groups after it are the way on (Closest names, Every nation);
   - the foot: one line of keys.

   A row is the Button atom's row as an `option` (role="option", aria-selected), never a tab stop: the focus stays
   in the field and the arrows move the highlight (aria-activedescendant on the field, the row's `id`), the ARIA
   combobox pattern. The highlighted row is the row's selection, a fill. A player's row is two lines: the
   PlayerName (role glyph and name), any Tags after it (Same name, Retired), and the line that tells him apart
   under it (country, role, born, caps; for a shared name, the Cricsheet identifier or "new this world"). A
   side's row leads with its Roundel, a competition's or a venue's with its Icon. The right column names the
   kind ("Player"), so a mixed list reads without its headings. `more` is a row that says how many are past the
   list and how to reach them; there is no infinite scroll.

   Every word in it is the secondary ink, never the muted: the muted is 3.85:1 on the overlay surface in the
   dark theme (U5's measurements, ui.md §4), and 3.18:1 on a highlighted row. A row's accessible name is the two
   lines it shows, its Tags included, unless `label` gives a better one (an identifier read character by
   character). Sizes: --search-results-width (560) and --search-results-height (470, the most it grows; the
   list scrolls inside it). Built from Surface, Segmented, Button, PlayerName, Roundel, Icon, Tag, Text and
   EmptyState. */
export function SearchResults({ title = "Search", kinds = ["All", "Players", "Sides", "Competitions", "Venues"], kind = "All", onKind, filters,
  groups = [], empty, foot = "↑ ↓ move, Enter opens, Esc closes", id = "search-results", label = "Search results", activeId, onOpen, style, ...rest }) {
  const h = React.createElement;
  const { Surface, Segmented, Button, PlayerName, Roundel, Icon, Tag, Text, EmptyState } = window.CricketManagerDesignSystem_9ca33b;
  const tagWords = (it) => (it.tags || []).map((t) => (typeof t === "string" ? t : t.text)).join(", ");
  const tags = (it) => (it.tags || []).map((t, k) => (typeof t === "string" ? h(Tag, { key: k }, t) : h(Tag, { key: k, tone: t.tone, mark: t.mark }, t.text)));
  /* Every row has an id, so the field can name the highlighted one: the item's, else its place in the list. */
  const row = (it, k, compact, place) => {
    const own = it.id || id + "-" + place + "-" + k;
    const picked = it.selected || (activeId != null && activeId === own);
    if (it.more) {
      return h(Button, { key: k, variant: "row", option: true, id: own, selected: picked, tabIndex: -1, className: "it more",
        onClick: it.onOpen || undefined }, h(Text, { role: "small", tone: "accent" }, it.more));
    }
    const lead = it.code ? h(Roundel, { code: it.code, size: "small" }) : it.icon ? h(Icon, { name: it.icon, className: "gl" }) : null;
    const name = it.role
      ? h(PlayerName, { name: it.name, role: it.role })
      : h("span", { className: "nm" }, lead, h(Text, { role: "small", tone: "primary" }, it.name));
    const said = it.label || [it.name, tagWords(it), compact ? null : it.line].filter(Boolean).join(", ");
    return h(Button, { key: k, variant: "row", option: true, id: own, selected: picked, tabIndex: -1,
      className: "it" + (compact ? " compact" : "") + (it.role ? " player" : ""), "aria-label": said,
      onClick: it.onOpen || (onOpen ? () => onOpen(it) : undefined) },
      h("span", { className: "l" },
        h("span", { className: "n" }, name, (it.tags || []).length ? h("span", { className: "tg" }, tags(it)) : null),
        !compact && it.line ? h(Text, { role: "caption", tone: "secondary", className: "ln" }, it.line) : null),
      !compact && it.meta ? h(Text, { role: "micro", tone: "secondary", className: "k" }, it.meta) : null);
  };
  const group = (g, i) => {
    const head = g.name + (g.count != null ? " (" + g.count + ")" : "") + (g.note ? ", " + g.note : "");
    const items = g.items || [];
    return h("div", { key: i, role: "group", "aria-label": head, className: "gr" },
      h("div", { className: "gh", "aria-hidden": true }, h(Text, { role: "label", tone: "secondary" }, head)),
      items.length
        ? (g.columns > 1
            ? h("div", { className: "cols", style: { gridTemplateColumns: "repeat(" + g.columns + ", minmax(0, 1fr))" } }, items.map((it, k) => row(it, k, true, i)))
            : items.map((it, k) => row(it, k, false, i)))
        : h(Text, { role: "caption", tone: "secondary", as: "div", className: "none" }, g.none || "None"));
  };
  return h(Surface, Object.assign({ variant: "overlay", className: "cm-sresults", style }, rest),
    h("div", { className: "hd" }, h("b", null, title)),
    h("div", { className: "kd" },
      h(Segmented, { options: kinds, value: kind, onChange: onKind, label: "Kind" }),
      filters ? h("div", { className: "fl" }, filters) : null),
    h("div", { className: "ls", role: "listbox", id, "aria-label": label },
      empty ? h("div", { className: "em" }, h(EmptyState, { title: empty.title }, empty.line)) : null,
      groups.map(group)),
    foot ? h("div", { className: "ft" }, h(Text, { role: "caption", tone: "secondary" }, foot)) : null);
}

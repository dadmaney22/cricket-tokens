import React from "react";

/* Bowlers down, batters across: what each bowler does to each batter. A cell the manager set is in text
   colour and 600; one that follows the bowler's or team plan is grey; an empty cell is an em dash (review item 32: the dot means only a dot ball). Every cell is
   the Button atom's row, small, named for its pairing; the picked cell is a row's selection, a fill (never a
   ring or an edge: selection is a fill, the user's rule, confirmed for this grid on 2026-10-30 after parity
   round 3 had briefly drawn a ring, and boards 10a and 10d redrawn to match). A bowler may carry his role
   (`role`, a role-* Icon name, with `roleName` for the words a screen reader hears): the icon leads his name
   in the secondary ink, as every bowler list on the boards leads with it (10a). `corner` heads the bowlers'
   column ("Bowler"). The heads are a table's (label role, capitals, muted) and the bowlers' names primary,
   as the board sets them.
   Keyboard (the grid pattern; the table is role="grid" because its cells take arrow keys): one tab stop, on the picked
   cell; Left and Right move along a bowler's row, Up and Down along a batter's column, Home and End to the row's ends,
   Ctrl+Home and Ctrl+End to the first and last cell, Enter or Space picks the cell. */
export function MatchupGrid({ bowlers = [], batters = [], cells = {}, selected, onSelect, corner = "", style, ...rest }) {
  const h = React.createElement;
  const { Button, Icon, Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: "button.cell", columns: batters.length || 1 }, rest);
  return h("div", Object.assign({ className: "cm-matchups", style }, rest, nav),
    h("table", { role: "grid" },
      h("thead", null, h("tr", null, h("th", { scope: "col", className: "corner" }, corner), batters.map((b) => h("th", { key: b.id, scope: "col" }, b.name)))),
      h("tbody", null, bowlers.map((w) => h("tr", { key: w.id },
        h("th", { scope: "row" }, h("span", { className: "who" },
          w.role ? h("span", { className: "ri", role: "img", "aria-label": w.roleName || w.role, title: w.roleName || undefined }, h(Icon, { name: w.role, size: 16 })) : null,
          w.name)),
        batters.map((b) => {
          const k = w.id + ":" + b.id, c = cells[k], on = selected === k, own = c && c.own;
          return h("td", { key: b.id },
            h(Button, { variant: "row", className: "cell", selected: on, "aria-pressed": on ? "true" : "false",
              "aria-label": w.name + " to " + b.name + ": " + (c ? c.label : "no plan"), onClick: onSelect ? () => onSelect(k) : undefined },
              h(Text, { role: "caption", tone: own || on ? "primary" : "muted" }, own ? h("b", null, c.label) : c ? c.label : "—")));
        }))))));
}

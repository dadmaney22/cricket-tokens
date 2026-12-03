import React from "react";

/* The frame for every Stats and Charts tab: the list of charts on the left under its CHARTS label (the Text
   atom's label role), each the Button atom's row, the chosen one a row's selection; the chosen chart, and its
   figures as a table directly under it, so a drawing is never the only way to read the numbers. The figures
   follow the chart rather than sitting at the panel's foot: a short chart in a tall panel left its table
   pinned under an empty gap (boards 15, 21, 28). The list is a bound list (a listbox that owns the one
   selection), each chart the row's option form; the label sits outside the listbox, which holds options only. Keyboard: the list is one tab stop (the chosen chart, else
   the first), Up and Down move along it, Home and End go to the ends, typing a letter goes to the next chart that
   starts with it, Enter or Space chooses.

   The chart's marks are the panel's: a side's line `ln` (the accent, 2 wide), the area under a lone line
   `area` (the accent's subtle tint, down to the axis: board 19's Runs and wickets, where the line is a
   running total and the shading says so), a wicket `wkt` (the negative dot), the axis `ax` and its
   figures `tk`. Two sides' lines take no area: one would hide the other. */
export function ChartPanel({ charts = [], value, onChange, children, figures, label = "Charts", style, ...rest }) {
  const h = React.createElement;
  const { Button, Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="option"]', orientation: "vertical", typeahead: true }, {});
  return h("section", Object.assign({ className: "cm-chartpanel", style }, rest),
    h("div", { className: "list" },
      h(Text, { role: "label", className: "hd" }, label),
      h("nav", Object.assign({ className: "opts", role: "listbox", "aria-label": label }, nav), charts.map((c) => h(Button, { key: c, variant: "row", option: true, selected: c === value,
        onClick: onChange ? () => onChange(c) : undefined }, c)))),
    h("div", { className: "view" }, h("div", { className: "chart" }, children || null), figures ? h("div", { className: "figs" }, figures) : null));
}

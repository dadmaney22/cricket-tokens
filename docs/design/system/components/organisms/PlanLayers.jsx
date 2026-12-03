import React from "react";

/* The layers a plan is made of, and what wins (Tactics · Bowling's pairing editor, board 10d): one row per
   setting (Line · length, Field, Variation, Longest spell, New ball), one column per layer (Team plan,
   Bowler's plan, Batter-specific) and the result column (What he bowls), so a manager sees where each part
   of the delivery comes from before he changes it.

   A layer's cell is { value, state }: "win" is the layer that decides the setting, in the text colour over
   the accent's rule; "lost" is set but overridden, muted and struck through; "none" is unset, a muted dash.
   `editing` names the layer being edited: its cells are raised between accent edges, and each holds what the
   screen puts there as its `editor`, a boxed Select (the regular variant, as board 10d boxes each one: these
   are the controls being edited, not a long table's quiet pickers). Every head is the table's muted label,
   the editing layer's too, as the board heads it: the raised column starts at the cells. The result column
   sits after the strong rule, in 600. The setting's name is the caption. */
export function PlanLayers({ layers = [], rows = [], editing, resultLabel = "What he bowls", label = "Where this plan comes from", style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  return h("table", Object.assign({ className: "cm-layers", "aria-label": label, style }, rest),
    h("thead", null, h("tr", null,
      h("th", { scope: "col" }, h(Text, { role: "label" }, "Setting")),
      layers.map((l) => h("th", { key: l.key, scope: "col" }, h(Text, { role: "label" }, l.label))),
      h("th", { scope: "col", className: "res" }, h(Text, { role: "label" }, resultLabel)))),
    h("tbody", null, rows.map((r) => h("tr", { key: r.key },
      h("th", { scope: "row", className: "k" }, h(Text, { role: "caption" }, r.label)),
      layers.map((l) => {
        const c = (r.cells || {})[l.key] || { state: "none" };
        if (l.key === editing) return h("td", { key: l.key, className: "ed" }, c.editor != null ? c.editor : c.value);
        const state = c.state || (c.value ? "lost" : "none");
        return h("td", { key: l.key, className: state }, state === "none" ? "—" : c.value);
      }),
      h("td", { className: "res" }, h("b", null, r.result))))));
}

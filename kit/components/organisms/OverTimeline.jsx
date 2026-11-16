import React from "react";

/* Spans laid along the overs of a day: who bowls from each end, which field is set. One lane per end or per
   kind of bowling; each span sized by its overs, named, and selectable. Pace in the accent, spin in info,
   so the two read apart by lightness as well as hue. A dashed marker shows a fixed point (the new ball);
   `now` is the over in play, a solid accent line. A span's `state`: "gap" (nobody set, dashed warning),
   "out" (the bowler cannot bowl, struck through), "affected" (an edit elsewhere moves it, dashed), "done"
   (bowled already, faded). `changed` marks a span the manager changed on this visit with a "•" after its
   name, as Tactics · Bowling's key reads ("• changed by you"). `resizable` draws a handle on each span's
   right edge. `slot` opens a row under a lane (`slotLane`, the selected span's lane when unset) across the
   track, for the selected span's editor: the editor sits between the ends, and the lanes stay one
   timeline, so the arrow keys still move between them. */
export function OverTimeline({ lanes = [], from = 1, to = 90, ticks, marker, now, onSelect, resizable, slot, slotLane, labelWidth = 70, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const span = to - from + 1;
  const tk = ticks || [from, Math.round((from + to) / 2), to];
  let under = slotLane;
  if (under == null) lanes.forEach((l, li) => { if (l.segments.some((s) => s.selected)) under = li; });
  return h("div", Object.assign({ className: "cm-overline", style: Object.assign({ gridTemplateColumns: labelWidth + "px minmax(0, 1fr)" }, style) }, rest),
    lanes.map((l, li) => [
      h("span", { key: "l" + li, className: "lb" }, l.label),
      h("div", { key: "s" + li, className: "segs" },
        l.segments.map((s, si) => h("button", { key: si, type: "button", style: { flex: s.overs },
          className: "seg" + (s.kind ? " " + s.kind : "") + (s.selected ? " on" : "") + (s.state ? " " + s.state : ""), "aria-pressed": s.selected ? "true" : "false",
          title: s.label + ", " + s.overs + " overs" + (s.state === "out" ? ", cannot bowl" : s.state === "gap" ? ", nobody set" : s.state === "affected" ? ", affected by this change" : "") + (s.changed ? ", changed by you" : ""),
          onClick: onSelect ? () => onSelect(li, si) : undefined },
          h("b", null, s.label, s.changed ? h("em", { className: "chg", title: "Changed by you" }, "•") : null), s.sub ? h("span", null, s.sub) : null,
          s.state === "affected" ? h(Icon, { name: "link", size: 13, className: "aff" }) : null,
          resizable && !s.state ? h("i", { className: "hd", "aria-hidden": "true" }) : null)),
        marker ? h("span", { className: "mk", title: marker.label, style: { left: ((marker.at - from) / span * 100) + "%" } }) : null,
        now ? h("span", { className: "now", title: "Over " + now, style: { left: ((now - from) / span * 100) + "%" } }) : null),
      slot && under === li ? [h("span", { key: "sl" + li }), h("div", { key: "so" + li, className: "slot" }, slot)] : null]),
    h("span", { key: "tl" }),
    h("div", { key: "tk", className: "tk" }, tk.map((t, i) => h("span", { key: i, style: { left: ((t - from) / (span - 1) * 100) + "%" } }, t))));
}

/* The timeline's key: what its marks mean, in a quiet line. `pace` and `spin` are the two lane swatches,
   `changed` the "•" a changed span carries, `marker` the dashed line (the new ball), `field` the selected
   span's swatch with the field's name (Fields by phase: "New ball · 3 slips"). Each item has a `label`;
   the kind gives the default words. It is placed where the board puts it: beside the totals under the
   bowling order (10), in the Panel's aside over the fields by phase (11). */
const LEGEND_WORDS = { pace: "Pace", spin: "Spin", changed: "changed by you", marker: "New ball due", field: "Selected" };
OverTimeline.Legend = function OverTimelineLegend({ items = [], label = "Key", style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-overkey", role: "list", "aria-label": label, style }, rest),
    items.map((it, i) => {
      const kind = typeof it === "string" ? it : it.kind;
      const words = (typeof it === "string" ? null : it.label) || LEGEND_WORDS[kind] || kind;
      return h("span", { key: i, role: "listitem", className: kind },
        kind === "changed" ? h("em", { "aria-hidden": "true" }, "•") : h("i", { "aria-hidden": "true" }), words);
    }));
};

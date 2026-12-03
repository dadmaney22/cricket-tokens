import React from "react";

/* WORKLOAD — rolling 30-day overs against his safe band, from WorkloadLedger.

   RECORD, so it prints the figure as well as drawing it.

   The safe line is InjuryModel.HeavyWorkloadOvers itself, not a display constant: a
   gauge whose line disagreed with the model that actually breaks bowlers down would
   teach the wrong lesson, confidently.

   Over the line the fill turns warning AND the caption says so in words, "past the
   line", before "safe to 90": the number is what makes the colour actionable, and the
   words are what make it readable without the colour.

   `nets` (P3-01, training, U10, 2026-11-03) is the part of `overs` bowled in nets, which
   a Hard training week adds to the same thirty days. The fill then splits: the match
   overs solid, the nets overs after them hatched in the same colour and edged in it, so
   the two differ by texture and by place, never by a second colour; and the caption
   prints the split in words ("84 overs: 72 match, 12 nets"). Without `nets` the gauge
   is one fill, exactly as before.

   `windowLabel={false}` drops the window's name where a column head already says it
   (a table's "Thirty days"). Written in createElement, so this source is what runs. */
export function WorkloadGauge({ overs = 0, nets, safe = 90, ceiling, windowLabel = "Rolling 30 days", style, ...rest }) {
  const h = React.createElement;
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const top = ceiling || Math.max(safe * 1.4, overs * 1.1);
  const v = Math.max(0, Math.min(1, overs / top));
  const s = Math.max(0, Math.min(1, safe / top));
  const split = nets != null;
  const n = split ? Math.max(0, Math.min(v, nets / top)) : 0;
  const over = overs > safe;
  const fill = over ? "var(--warning)" : "var(--accent)";
  const name = `${overs} overs in the last thirty days` + (split ? `, ${overs - nets} in matches, ${nets} in nets` : "") +
    `, safe to ${safe}` + (over ? ", past the line" : "");
  const bar = { position: "absolute", top: 2, bottom: 2 };
  return h("div", Object.assign({ style: Object.assign({ display: "grid", gap: 5 }, style) }, rest),
    h("span", { role: "img", "aria-label": name, style: { position: "relative", display: "block", height: 9, background: "var(--meter-track)", borderRadius: 2 } },
      h("span", { style: { position: "absolute", top: 0, bottom: 0, left: 0, width: `${s * 100}%`, background: "var(--positive-subtle)", borderRight: "1px dashed var(--positive)" } }),
      h("span", { className: "cm-fillgrow", style: Object.assign({ left: 0, width: `${(v - n) * 100}%`, background: fill, borderRadius: n > 0 ? "2px 0 0 2px" : 2 }, bar) }),
      n > 0 ? h("span", { className: "cm-fillgrow", style: Object.assign({ left: `${(v - n) * 100}%`, width: `${n * 100}%`, borderRadius: "0 2px 2px 0",
        background: `repeating-linear-gradient(135deg, ${fill} 0 2px, transparent 2px 4px)`, boxShadow: `inset 0 0 0 1px ${fill}` }, bar) }) : null),
    h("span", { style: { display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0 var(--space-3)" } },
      windowLabel !== false ? h(Text, { role: "micro", tone: "muted" }, windowLabel) : null,
      h(Text, { role: "micro", tone: "muted" },
        h(Text, { role: "micro", tone: "primary" }, h("b", null, overs)), " overs",
        split ? `: ${overs - nets} match, ${nets} nets` : null,
        over ? h(Text, { role: "micro", tone: "primary" }, ", past the line") : null,
        ". Safe to ", safe)));
}

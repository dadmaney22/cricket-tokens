import React from "react";

/* An innings, a session or a day at a glance, as the moment cards draw it (review items 18, 19, 26, the user's frame B,
   2026-11-23): a heading, then one bordered box. One part, two forms.

   The innings form (a wicket, a milestone): the heading "Shafique's innings" from `name`; row 1 three cells, Fours |
   Sixes | Strike rate, each the label first (caption, secondary) then the figure in the display face at the figure
   size, the cells divided by thin rules; row 2, on the raised step, two Meters, Dot balls and In control (`dots`,
   `control`, 0 to 1), their percentage as the figure. Runs and balls are not repeated: the card's title says them.
   Without dots or control the Meter row is left out; one alone is drawn alone.

   The session form (`variant="session"`: lunch, tea, the day at stumps): the `heading` given ("The morning session",
   "The day"); row 1 four cells, Overs | Runs | Wickets | Run rate; then either a raised row of small label-value
   cells (Fours, Sixes) with a Dot balls Meter across the last two columns, or one raised row per session (`sessions`:
   Morning, Afternoon, Evening, each its overs, score and run rate), or neither.

   The heading is a heading, not an eyebrow (the user and the impeccable pass both refused a small uppercase label).
   A missing figure is left out, never drawn empty. Figures are text, so no fact rests on a Meter's fill. */
export function InningsSummary({ variant = "innings", name, heading, fours, sixes, strikeRate, dots, control, overs, runs, wickets, runRate, sessions, style, ...rest }) {
  const h = React.createElement;
  const { Meter, Text } = window.CricketManagerDesignSystem_9ca33b;
  const pct = (v) => Math.round(Math.max(0, Math.min(1, v)) * 100) + "%";
  const cell = (label, value, key) => h("div", { key, className: "c" },
    h(Text, { role: "caption", tone: "secondary" }, label),
    h("b", { className: "fg" }, value));
  const meter = (label, value, key) => value == null ? null : h(Meter, { key, value, band: "accent", label, figure: pct(value) });
  const session = variant === "session";
  const title = heading != null ? heading : name ? name + "’s innings" : null;

  let first, second = null;
  if (session) {
    first = h("div", { className: "r1 four" }, cell("Overs", overs, "o"), cell("Runs", runs, "r"), cell("Wickets", wickets, "w"), cell("Run rate", runRate, "rr"));
    if (sessions && sessions.length) {
      second = sessions.map((s, i) => h("div", { key: i, className: "r2 rows" },
        h(Text, { role: "small", tone: "primary", className: "sn" }, s.name),
        h(Text, { role: "small", tone: "secondary" }, s.overs + " overs"),
        h(Text, { role: "small", tone: "primary", className: "sc" }, s.score),
        h(Text, { role: "small", tone: "secondary" }, "Run rate " + s.runRate)));
    } else if (fours != null || sixes != null || dots != null) {
      second = h("div", { className: "r2 four" },
        fours != null ? h("div", { className: "kv" }, h(Text, { role: "caption", tone: "secondary" }, "Fours"), h("b", null, fours)) : h("span", null),
        sixes != null ? h("div", { className: "kv" }, h(Text, { role: "caption", tone: "secondary" }, "Sixes"), h("b", null, sixes)) : h("span", null),
        dots != null ? h("div", { className: "kv mt" }, meter("Dot balls", dots, "d")) : null);
    }
  } else {
    first = h("div", { className: "r1 three" }, cell("Fours", fours, "f"), cell("Sixes", sixes, "s"), cell("Strike rate", strikeRate, "sr"));
    if (dots != null || control != null) second = h("div", { className: "r2 meters" }, meter("Dot balls", dots, "d"), meter("In control", control, "c"));
  }

  return h("section", Object.assign({ className: "cm-insum" + (session ? " session" : ""), style }, rest),
    title ? h(Text, { role: "heading", as: "h3" }, title) : null,
    h("div", { className: "box" }, first, second));
}
InningsSummary.variants = ["innings", "session"];

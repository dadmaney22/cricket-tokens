import React from "react";

/* ONE STAND, as a row of the Partnerships chart, outside the chart: a moment card's partnership (P2-08). It is the
   chart's own marks and not a meter of its own, so a stand on a wicket card and on the Stats tab cannot drift apart:
   the wicket's ordinal in the muted figure, then the bar, then the stand's runs (balls) after it, and the chart's key
   line under it.

   The bar is the stand laid end to end: the first-named batter's runs in the accent, the second's in lime and the
   extras in the run pip's grey, each segment as long as its runs, 20 high with 2 corners. The whole stand fills the
   bar's room (one row has nothing to be scaled against), so a segment's width is its share. A part with no runs
   draws nothing. The row computes no cricket: the ordinal, the figure after the bar, the segment values and the key
   arrive finished, as the game's PartnershipRow record makes them. `label` is the row said in words, the group's
   accessible name ("3rd wicket partnership: 64 (112); Duckett 38 (61), Crawley 23 (51), extras 3").

   Built from the Text atom alone; the key's swatches and the bar are the part's own marks. */
const INKS = ["var(--accent)", "var(--lime)", "var(--pip-run)"];

function tokenOf(key) {
  if (typeof key !== "string") return INKS[Math.abs(Number(key) || 0) % INKS.length];
  const name = key.replace(/[A-Z]/g, (c, at) => (at > 0 ? "-" : "") + c.toLowerCase());
  return "var(--" + name + ")";
}

/* THE STAND FORM (`variant="stand"`, review item 31, Partnerships option A, 2026-11-23): one row per stand on the Stats
   tab. The wicket's ordinal in the display face; the batter in first on the left with his runs (balls) under his name,
   right-aligned to the bar; the partner on the right; between them the bar on a rounded track, split by who scored what
   (the first batter in the accent, the extras in the run pip's grey, the partner in lime: the row's own inks), centred
   and as long as the stand against the innings' best (`scale`, 0 to 1); the stand's runs in the display face with its
   balls after them at the right. `first` and `second` are { name, figure }; `parts` stay [first, second, extras]. The
   chart's key is the screen's, once, under all the rows. */
export function PartnershipRow({ variant, ordinal, parts = [], value, legend = [], label, first, second, scale = 1, total, balls, style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  if (variant === "stand") {
    const [a = 0, b = 0, x = 0] = parts;
    const seg = (runs, ink, key) => runs > 0 ? h("span", { key, className: "seg", style: { flexGrow: runs, "--ink": ink } }) : null;
    return h("div", Object.assign({ role: "group", "aria-label": label || (ordinal + " wicket partnership: " + total), className: "cm-partrow stand", style }, rest),
      h("b", { className: "ord" }, ordinal),
      first ? h("span", { className: "man a" }, h(Text, { role: "body", tone: "primary", className: "nm" }, first.name), h(Text, { role: "caption", tone: "secondary" }, first.figure)) : h("span", null),
      h("div", { className: "track", "aria-hidden": "true" },
        h("div", { className: "bar", style: { width: Math.max(0, Math.min(1, scale)) * 100 + "%" } },
          seg(a, "var(--accent)", "a"), seg(x, "var(--pip-run)", "x"), seg(b, "var(--lime)", "b"))),
      second ? h("span", { className: "man b" }, h(Text, { role: "body", tone: "primary", className: "nm" }, second.name), h(Text, { role: "caption", tone: "secondary" }, second.figure)) : h("span", null),
      h("span", { className: "tot" }, h("b", null, total), balls ? h(Text, { role: "body", tone: "secondary", as: "span" }, " ", balls) : null));
  }
  return h("div", Object.assign({ role: "group", "aria-label": label || (ordinal ? ordinal + " wicket partnership: " + value : value), className: "cm-partrow", style }, rest),
    h("div", { className: "row" },
      h(Text, { role: "micro", tone: "muted", className: "ord" }, ordinal),
      h("div", { className: "bar", "aria-hidden": "true" }, parts.map((runs, i) => (runs > 0
        ? h("span", { key: i, className: "seg", style: { flexGrow: runs, "--ink": tokenOf(legend[i] ? legend[i].ink : i) } })
        : null))),
      h(Text, { role: "micro", tone: "primary", className: "val" }, h("b", null, value))),
    legend.length ? h("div", { className: "key" }, legend.map((e, i) => h(Text, { key: i, role: "micro", as: "span" },
      h("i", { "aria-hidden": "true", style: { "--ink": tokenOf(e.ink) } }), e.label))) : null);
}

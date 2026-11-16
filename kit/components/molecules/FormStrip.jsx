import React from "react";

/* FORM — what he actually scored, against HIS OWN standard.

   This is RECORD, so no scouting lens touches it and it prints its figures beside the
   picture. Bar height is the score against his own average, not a fixed scale: a fifty
   is a good day for a number eight and an ordinary one for a number three.

   A DUCK IS A STUB, NOT AN ABSENCE. A zero drawn as nothing reads as "did not bat",
   which is a different and much less interesting fact.

   Two forms, and they are the same data:
     `bars`    — the source's form strip. Height carries the score, so the shape of a
                 run of innings reads at a glance.
     `squares` — one box per innings, graded: the kit's Last 6 (`k-sq`). Denser and
                 flatter; it fits a table row where a 24px strip does not, and it is the
                 player table's Last 6 column.

   THE FORM RAMP IS ITS OWN (U3, 2026-11-03), as DESIGN.md §2 and tokens.json say: mint,
   lime, the lighter olive `form-low`, and `form-poor` (red) at the bottom. It had been
   drawing the grade pill's ramp, whose bottom step is the overlay neutral: 1.20:1 against
   the panel, so a poor innings all but vanished from a Last 6 column (U4's N5).

   NOTHING IN COLOUR ALONE. Lightness separates the top two steps from the third (lime is
   2.5:1 from the olive), and the bottom step is a SHAPE in squares: a ring in form-poor,
   not a fill, because the olive and the red sit at the same lightness and only hue told
   them apart. In bars the height carries it. Every square and bar carries its figure on
   hover, and the accessible name says each innings in words against his average. */

const bandOf = (runs, standard) => {
  if (runs === 0) return "duck";
  const r = runs / (standard || 35);
  if (r >= 1.4) return "high";
  if (r >= 0.8) return "mid";
  if (r >= 0.3) return "low";
  return "poor";
};

const fills = {
  high: "var(--grade-high)",
  mid: "var(--grade-mid)",
  low: "var(--form-low)",
  poor: "var(--form-poor)",
  duck: "var(--form-poor)",
};

const words = { high: "well above", mid: "around", low: "below", poor: "well below", duck: "a duck" };

export function FormStrip({
  innings = [], standard = 35, form = "bars", figures, height, style, ...rest
}) {
  const h = React.createElement;
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const peak = Math.max(1, ...innings);
  const avg = Math.round((standard || 35) * 10) / 10;
  const label = `Last ${innings.length} innings, against his average of ${avg}: `
    + innings.map((runs) => (runs === 0 ? "0, a duck" : `${runs}, ${words[bandOf(runs, standard)]}`)).join("; ");

  if (form === "squares") {
    /* The class carries the look (bundle.css `.cm-formsq`): the size is `--form-square-size`, the kit's 11. */
    return h("span", Object.assign({ className: "cm-formsq", role: "img", "aria-label": label, style }, rest),
      innings.map((runs, i) => {
        const band = bandOf(runs, standard);
        return h("i", { key: i, className: band === "duck" ? "poor" : band, title: String(runs) });
      }));
  }

  return h("span", Object.assign({ style: Object.assign({ display: "inline-flex", alignItems: "center", gap: "var(--space-4)" }, style) }, rest),
    h("span", {
      role: "img", "aria-label": label,
      style: { display: "inline-flex", alignItems: "flex-end", gap: 2, height: height || "var(--strip-height)" },
    }, innings.map((runs, i) => {
      const band = bandOf(runs, standard);
      return h("b", { key: i, title: String(runs), style: {
        display: "block", width: 9, flex: "none", borderRadius: "1px 1px 0 0",
        background: fills[band],
        height: band === "duck" ? 2 : `${Math.max(6, (runs / peak) * 100)}%`,
      } });
    })),
    figures !== false ? h(Text, { role: "micro", tone: "muted" }, innings.join(" · ")) : null);
}

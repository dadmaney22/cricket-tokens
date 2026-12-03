import React from "react";

/* The job offer (P2-01, U1, 2026-11-03): the board's offer, written out as the manager chooses during career
   setup, and in full on Review. Organism, built from Roundel, Tag, FactRow, StarRating, ObjectiveRow and Text.
   - `team` set: a hero in the profile hero's wash (.cm-hero), the large roundel, the side, the post and its
     start date, the side's band as a Tag, and the board's words as a quotation with its cite.
   - `facts`: a FactRow (the manager, reputation, formats, database).
   - `pending`: facts not chosen yet, each a dashed box naming the step that fills it; never a blank.
   - `strength`: a small table, each format with its strength as a StarRating and the side's world ranking.
   - `objectives`: the board's expectations, each with its importance as a Tag (Required warning and triangle,
     Expected info and diamond, Hoped for neutral: word and shape, never colour alone) and where it is judged.
     Each is an ObjectiveRow with no status (P2-04, 2026-11-03): the board's objectives on Office › Board are
     the same rows once they are being judged, so an offer and the job read as one list.
   `wide` is Review's form: the objectives and the strength side by side under the facts. */
export function JobOffer({ team, name, post, band, quote, cite = "The board", facts = [], pending = [], strength = [], objectives = [], note, label = "Job offer", wide, style, ...rest }) {
  const h = React.createElement;
  const { Roundel, Tag, FactRow, StarRating, ObjectiveRow } = window.CricketManagerDesignSystem_9ca33b;
  const lab = t => h("span", { className: "cm-mlab" }, t);
  const hero = team ? h("section", { className: "cm-hero jo-hero", style: { "--team-color": "var(--team-" + String(team).toLowerCase() + ")" } },
    h("div", { className: "hd" }, h(Roundel, { code: team, size: "large" }),
      h("div", null, h("h2", null, name), post ? h("span", { className: "sub" }, post) : null),
      band ? h(Tag, { tone: band.tone || "info", mark: band.mark || "diamond" }, band.label) : null),
    quote ? h("blockquote", null, quote, h("cite", null, cite)) : null) : h("div", { className: "jo-label" }, lab(label));
  const table = strength.length ? h("div", { className: "jo-sec" }, lab("Squad strength"),
    h("table", { className: "jo-strength" },
      h("thead", null, h("tr", null, ["Format", "Strength", "World ranking"].map(t => h("th", { key: t, scope: "col" }, lab(t))))),
      h("tbody", null, strength.map(s => h("tr", { key: s.format },
        h("td", null, h("b", null, s.format)), h("td", null, h(StarRating, { value: s.value, label: s.format + " strength" })), h("td", { className: "rk" }, s.rank)))))) : null;
  const objs = objectives.length ? h("div", { className: "jo-sec" }, lab("Board expectations"),
    h("ul", { className: "jo-objs" }, objectives.map((o, i) => h(ObjectiveRow, { key: i, importance: o.importance,
      tone: o.tone || "neutral", mark: o.mark, text: o.text, where: o.where }))),
    note ? h("span", { className: "jo-note" }, note) : null) : null;
  const waits = pending.map((p, i) => h("div", { key: i, className: "jo-pending" }, lab(p.label), h("span", null, p.text)));
  const body = h("div", { className: "jo-body" + (wide ? " wide" : "") },
    facts.length ? h(FactRow, { facts }) : null, waits,
    /* Spread, so React sees positional children and not an unkeyed array. */
    ...(wide ? [h("div", { className: "jo-cols" }, objs, table)] : [table, objs]));
  return h("div", Object.assign({ className: "cm-joboffer", role: "complementary", "aria-label": label, style }, rest), hero, body);
}

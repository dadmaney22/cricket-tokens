import React from "react";

/* A bowler's figures as cricket writes them: overs, maidens, runs, wickets, then the economy, each number
   labelled underneath. Read as one line (9-2-24-0), so it is not a boxed grid. RECORD: print the numbers. */
export function SpellFigures({ label = "This spell", overs, maidens, runs, wickets, economy, style, ...rest }) {
  const h = React.createElement;
  const parts = [["Overs", overs], ["Mdns", maidens], ["Runs", runs], ["Wkts", wickets]];
  const kids = [];
  parts.forEach(([k, v], i) => {
    if (i) kids.push(h("span", { key: "d" + i, className: "dash" }, "–"));
    kids.push(h("span", { key: k, className: "fig" }, h("b", null, v), h("i", null, k)));
  });
  if (economy != null) kids.push(h("span", { key: "econ", className: "fig econ" }, h("b", null, economy), h("i", null, "Econ")));
  const aria = label + ": " + overs + " overs, " + maidens + " maidens, " + runs + " runs, " + wickets + " wickets" + (economy != null ? ", economy " + economy : "");
  return h("div", Object.assign({ className: "cm-spellfig", role: "group", "aria-label": aria, style }, rest),
    h("span", { className: "cm-mlab" }, label),
    h("div", { className: "row", "aria-hidden": "true" }, kids));
}

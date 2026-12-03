import React from "react";

/* A line of metadata: the ground and the date, the match and the format, a save's side, year and time. Review item 32
   (the user, 2026-11-23): the middle dot is no longer a separator anywhere in the game, and a metadata line in a
   header, a band, a card or a footer divides its items with thin vertical rules, one item to a span, a 1px
   --border-strong rule between them with space either side, as the moment cards' band does. The items come in as a
   list and the part draws the rules, so no screen draws one and no presenter joins a string.

   It is inline (spans only) and takes its type and ink from where it sits, so a screen sets the size with the Text
   role around it. An empty or missing item is dropped. The rules are decoration: a screen reader hears the items
   with a comma between them. */
export function MetaLine({ items = [], style, className, ...rest }) {
  const h = React.createElement;
  const shown = items.filter((it) => it !== null && it !== undefined && it !== false && it !== "");
  return h("span", Object.assign({ className: "cm-metaline" + (className ? " " + className : ""), style }, rest),
    shown.map((it, i) => h("span", { key: i, className: "mi" },
      i > 0 ? h("span", { className: "cm-sr" }, ", ") : null,
      it)));
}

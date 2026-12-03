import React from "react";

/* Somebody else's words, attributed (P3-04, the press, U9, 2026-11-03). The game speaks in its own plain voice
   everywhere; a journalist's question, a report's headline, a pundit's view, a player's post and the manager's
   own earlier answer are other people's speech, and must never be mistaken for the game's statement of fact.
   So they are one part: the words in quotation marks, set as a quotation (a blockquote), and who said them
   under it, always. `by` is required: words nobody said are the game's own, and the game does not quote itself.

   - The words take the Text `body` role in the primary ink, at the narrative measure; `size="small"` is the
     `small` role, for a line quoted inside a table, a KeyValues or a list ("You moved it on, Mon 8 Jun"), and
     `size="lead"` the `name` role, for a report's headline leading a card (the hub's headline card). Three
     sizes, closed. The opening mark hangs into the margin so the words, not the mark, line up with the text
     around them.
   - The cite line is `by`, `source`, `when` (commas, review item 32) in the Text `note` role and the secondary ink: attribution is the
     rule this part exists for, so it is never the muted ink that falls under 4.5:1 on a raised fill.
   - `says` is the verb the reader hears before the words ("asks", "wrote", "said"): the figure is a group
     named "Nadia Farooqi, The Daily Crease, asks", so who is speaking is heard first, as it is seen last.

   No box, no rule down the side and no accent: a quotation is told by its marks and its attribution, so it sits
   in a panel, a list or a table cell as plain type. Built from Text. */
const SIZES = ["lead", "body", "small"];
const ROLE = { lead: "name", body: "body", small: "small" };

export function Quote({ children, by, source, when, says = "says", size = "body", style, ...rest }) {
  const h = React.createElement;
  const { Text } = window.CricketManagerDesignSystem_9ca33b;
  const s = SIZES.indexOf(size) >= 0 ? size : "body";
  const cite = [by, source, when].filter(Boolean).join(", ");
  const name = [by, source].filter(Boolean).join(", ") + (by ? ", " + says : "");
  return h("figure", Object.assign({ className: "cm-quote is-" + s, role: "group", "aria-label": name || undefined, style }, rest),
    h("blockquote", null, h(Text, { as: "p", role: ROLE[s], tone: "primary" }, "“", children, "”")),
    by ? h("figcaption", null, h(Text, { role: "note", tone: "secondary" }, cite)) : null);
}
Quote.sizes = SIZES;

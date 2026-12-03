import React from "react";

/* One line of the feed (P2-02, the hub, U2, 2026-11-03): an inbox item on the Hub's Overview and Inbox, and a
   line of the world's record in News. One part, so a result reads the same wherever it is met, and every
   later sender (the squad due, the board, an NOC, the analyst, the press) arrives in the same shape.

   It is the Button atom's ledger row (variant row, ruled; `option` inside a listbox) laid out as five
   columns: the unread Dot, the sender's Icon in a small disc, the words, and the meta (when, the state's
   Tag, the read tick). The words lead with the title and put the sender under it, in the note role: the
   icon already says who, and the title is what the manager reads first.

   `state` is closed and says what the row is, in words as well as in look:
   - blocks: a decision on its deadline day. The row takes the warm wash (Button's tone="warm"), its icon
     disc turns warm, and the Tag reads Blocks with a triangle, so it never rests on colour.
   - decision: a decision waiting. The Tag reads Decision (warning, dot).
   - unread: a notice or a report not yet opened. The Dot and the title at 600 carry it.
   - read: opened. The Dot keeps its place and draws nothing; a double tick says read.
   - done: a decision answered. Tag Done (accent); `line` says what was decided and when.
   - closed: an item whose subject has gone. Tag Closed (neutral); `line` says why.
   Its accessible name is sender, title, when and the state in words ("decision, blocks"), unless `label`
   overrides it.

   `compact` is News's form: one line (the Dot, the date in a fixed column, the icon, the sentence, the kind
   in words at the end), for a month of the world's record, where two lines a row would halve what is read. */
const STATES = ["blocks", "decision", "unread", "read", "done", "closed"];
const WORDS = { blocks: "decision, blocks", decision: "decision", unread: "unread", read: "read", done: "decision, done", closed: "closed" };

export function FeedRow({ title, sender, icon = "news", when, state = "read", line, compact, selected, option, onClick, label, className, style, ...rest }) {
  const h = React.createElement;
  const { Button, Dot, Icon, Text, Tag } = window.CricketManagerDesignSystem_9ca33b;
  const s = STATES.indexOf(state) >= 0 ? state : "read";
  const fresh = s === "blocks" || s === "decision" || s === "unread";
  const tag = s === "blocks" ? h(Tag, { tone: "warning", mark: "triangle" }, "Blocks")
    : s === "decision" ? h(Tag, { tone: "warning" }, "Decision")
    : s === "done" ? h(Tag, { tone: "accent" }, "Done")
    : s === "closed" ? h(Tag, null, "Closed") : null;
  const tick = s === "read" ? h(Icon, { name: "dchk", size: "small", className: "tk" }) : null;
  const name = label || [sender ? sender + ": " + title : title, [when, WORDS[s]].filter(Boolean).join(", ")].join(". ");
  const words = h(Text, { role: "small", tone: fresh ? "primary" : "secondary" }, fresh ? h("b", null, title) : title);
  /* The muted ink falls below 4.5:1 on the warm wash and on the selection fill, so a row that wears either
     sets its sender and its date in the secondary ink. */
  const quiet = s === "blocks" || selected ? "secondary" : "muted";
  const cls = "cm-feedrow" + (compact ? " compact" : "") + (className ? " " + className : "");
  const body = compact
    ? [h(Dot, { key: "d", kind: "unread", read: !fresh }), h(Text, { key: "w", role: "caption", tone: quiet }, when),
       h("span", { key: "i", className: "ic" }, h(Icon, { name: icon, size: "small" })), h("span", { key: "t", className: "tx" }, words),
       h(Text, { key: "k", role: "micro", tone: quiet }, sender)]
    : [h(Dot, { key: "d", kind: "unread", read: !fresh }),
       h("span", { key: "i", className: "ic" }, h(Icon, { name: icon, size: "default" })),
       h("span", { key: "t", className: "tx" }, words, sender ? h(Text, { role: "note", tone: quiet }, sender) : null,
         line ? h(Text, { role: "caption", tone: "secondary" }, line) : null),
       h("span", { key: "m", className: "mt" }, when ? h(Text, { role: "micro", tone: quiet }, when) : null, tag, tick)];
  return h(Button, Object.assign({ variant: "row", ruled: true, tone: s === "blocks" ? "warm" : undefined, option, selected,
    onClick, className: cls, "aria-label": name, style }, rest), body);
}
FeedRow.states = STATES;

import React from "react";

/* A rule written as a sentence with its choices inside it: "If [2 wickets] fall in [5 overs], [Block] for
   [5 overs]." The choices are inline Selects; the sentence reads aloud as the rule it is. One remove
   button at the end, the quiet IconButton. */
export function RuleSentence({ children, onRemove, removeLabel = "Remove this rule", style, ...rest }) {
  const h = React.createElement;
  const { IconButton } = window.CricketManagerDesignSystem_9ca33b;
  return h("div", Object.assign({ className: "cm-rulesent", style }, rest), children,
    onRemove ? h(IconButton, { icon: "x", label: removeLabel, className: "x", onClick: onRemove }) : null);
}

import React from "react";

/* A rule the selection has to satisfy: the count, the requirement, and whether it is
   met. The squad-registration pattern.

   A tick and a cross are SHAPES inside a ring (the Icon atom's check and x), not colours
   in a circle — the state survives greyscale. And the distinction the component exists to
   carry: a RULE is something the game will refuse, an OBJECTIVE is something the board
   asked for. The second is a warning, never an error, because failing it is allowed. The
   count and the requirement are the Text atom's body and micro. */

export function RuleCheck({ count, requirement, met = true, objective, style, ...rest }) {
  const { Icon, Text } = window.CricketManagerDesignSystem_9ca33b;
  const tone = met ? "ok" : objective ? "warn" : "neg";
  return (
    <div className="cm-rulecheck" style={style} {...rest}>
      <span aria-hidden="true" className={"ring " + tone}>
        <Icon name={met ? "check" : "x"} size="caret" strokeWidth={2.4} />
      </span>
      <div className="txt">
        <Text role="body" as="div"><b>{count}</b></Text>
        <Text role="micro" tone="muted" as="div">{requirement}</Text>
      </div>
    </div>
  );
}

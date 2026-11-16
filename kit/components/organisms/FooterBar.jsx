import React from "react";

/* The bar under a table or a squad: a state on the left (a check, a warning or a cross in a circle, and
   a sentence) and the actions on the right. The icon is a glyph in a circle, so the state does not rest
   on colour. `pending` (P5-07) is a decision still open, with its date ("Not instructed · Due Sat 30 May"):
   the clock in the neutral circle, because nothing is wrong and nothing is done, which a tick would say. */
export function FooterBar({ state, tone = "positive", note, children, style, ...rest }) {
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const cls = tone === "negative" ? "bad" : tone === "warning" ? "warn" : tone === "neutral" ? "neutral" : tone === "pending" ? "pending" : "";
  const name = tone === "negative" ? "x" : tone === "warning" ? "alert" : tone === "pending" ? "clock" : "check";
  return <div className="cm-footbar" style={style} {...rest}>
    {state ? <div className="st"><span className={"cm-okic " + cls}><Icon name={name} /></span><span>{state}{note ? <small>{note}</small> : null}</span></div> : <span style={{ marginRight: "auto" }} />}
    {children}
  </div>;
}

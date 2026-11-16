import React from "react";

/* The toss coin, fallen: the face it landed on, who called, who won. The winner's coin is the accent.
   It animates once where motion is allowed; with reduced motion it is simply shown fallen. */
export function Coin({ face = "Heads", won = true, caller, winner, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-coinwrap", style }, rest),
    h("div", { className: "cm-coin" + (won ? " won" : ""), role: "img", "aria-label": "The coin. " + face + (winner ? ". " + winner + " won the toss." : ".") }, h("b", null, face)),
    caller ? h("span", { className: "cm-mlab" }, caller + " called heads") : null);
}

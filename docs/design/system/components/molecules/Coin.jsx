import React from "react";

/* The toss coin: the face it landed on, who called, who won. The winner's coin is the accent.

   THE TOSS (review item 16, the user's option B, "flip and land", 2026-11-23). Given `toss`, the coin is tossed from
   where it lies: it rises 120px while tumbling end over end (five turns), reaches the top at 45% of the toss, falls
   with an ease-in, lands at 88% and settles with one small 8px bounce, over --duration-toss on the --ease-settle curve.
   A soft shadow under it (the raised surface, an ellipse) narrows to 45% and fades as the coin rises, and returns as
   it lands. The coin ends on the face the engine drew: the motion is decoration over a result already decided, never
   the thing that decides it.

   What follows the toss is the part's `children` (the result, who called, the choice): it fades in, 4px upward, over
   --duration-slow as the toss ends, in a polite live region so the result is read when it appears. `onLanded` is
   called once the coin is down (at once when nothing moves), so a screen can move focus to the first choice.

   REDUCED MOTION. With the game's own switch off (`toss` false) or the system's prefers-reduced-motion, the coin is
   shown already landed with what follows it in place; nothing moves and nothing fades. The system's setting wins over
   the game's. The part owns this, so no screen has to. The toss plays once, as the part mounts; a screen that should
   show it landed on a return passes `toss={false}`. */
export function Coin({ face = "Heads", won = true, caller, winner, toss = false, onLanded, children, style, ...rest }) {
  const h = React.createElement;
  const reduced = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const moving = toss && !reduced;
  const [landed, setLanded] = React.useState(!moving);
  const told = React.useRef(false);
  const land = () => {
    setLanded(true);
    if (!told.current && onLanded) { told.current = true; onLanded(); }
  };
  /* Down at the animation's end, or, should that never come (a page in the background, a renderer that skips it, a test
     with no stylesheet), when --duration-toss has run: at once when the token is absent or zero. */
  React.useEffect(() => {
    if (!moving) { land(); return undefined; }
    const ms = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--duration-toss"));
    if (!(ms > 0)) { land(); return undefined; }
    const timer = setTimeout(land, ms + 100);
    return () => clearTimeout(timer);
  }, []);

  const coin = h("div", {
    className: "cm-coin" + (won ? " won" : ""), role: "img",
    "aria-label": "The coin. " + face + (winner ? ". " + winner + " won the toss." : "."),
    onAnimationEnd: moving ? (e) => { if (e.target === e.currentTarget) land(); } : undefined,
  }, h("b", null, face));

  return h("div", Object.assign({ className: "cm-coinwrap" + (moving ? " tossing" : "") + (landed ? " landed" : ""), style }, rest),
    h("div", { className: "stage" },
      h("span", { className: "shadow", "aria-hidden": "true" }),
      coin),
    caller ? h("span", { className: "cm-mlab" }, caller + " called heads") : null,
    children ? h("div", { className: "after", "aria-live": "polite" }, landed ? children : null) : null);
}

import React from "react";

/* One delivery from two views: from behind the bowler (line, where it pitched, where it went on to) and
   side on (length and bounce). The ball's path is the accent; the plan's target, when this is your
   bowler, is a dashed ring. Positions: `pitch` is [lateral, length] with lateral -1 (wide outside off) to
   1 (wide down leg) and length 0 at the batter's stumps to 1 at the bowler's; `stumps` is the lateral
   at the stumps; `height` is the ball's height there, 1 being the top of the stumps.

   `caption` is the ball told in words under the views, the feed's own line in beats (P2-08, 2026-11-02):
   { beats, shown, tone }. `beats` are BallCommentary's clauses in order, who to whom, the delivery, the
   stroke, the result; joined they are the commentary line. `shown` is how many have landed (all, by default):
   the rest keep their place, unseen, so the line never reflows while it builds. The last beat is the result,
   in 600 and in `tone`'s colour: "wicket" negative, "boundary" the accent, "drop" warning. The line is a
   live region only once the last beat lands, so a screen reader hears it once, whole.

   `flight` is how much of the ball's path may be drawn yet (X-35, 2026-11-22), for a ball still being watched:
   "none" draws the pitch, the stumps and the plan and no ball; "pitch" the flight as far as the bounce and the
   ball where it pitched; "whole" (the default) the path on to the stumps as well. The caller's clock decides
   which; the part never works out a result. A `label` should say no more than the stage shows.

   MOTION (docs/pm/motion-direction.md, "The watched ball, the Hawk-Eye replay"). Each mark fires when the caller's clock
   reaches it, never on a clock of the part's own: when the flight first reaches the bounce, a ring ripples once where it
   pitched (--duration-moment); when the path is whole, `struck` (bowled, or out lbw: the engine's dismissal) lights the
   stumps in the negative. `pad` is where the ball struck the pad, [lateral, length, height] in the same frame as the pitch,
   from the engine's own geometry: the path then stops at the pad with a warning ring, and once the path is whole a dashed
   line draws on from the pad to the stumps, to the point the engine judged it would pass them. The part never
   extrapolates it. `fullToss` (it never pitched) has no bounce to ripple. Reduced motion: the whole path drawn still, the bounce and the pad marked, the stumps lit on a wicket. */
export function HawkEye({ pitch = [0, 0.3], release = 0.3, stumps = 0, height = 0.7, plan, caption, flight = "whole", struck, pad, fullToss, label = "Hawk-Eye", style, ...rest }) {
  const h = React.createElement;
  const { Motion } = window.CricketManagerDesignSystem_9ca33b;
  const yb = (l) => 14 + l * 92, half = (y) => 16 + (y - 14) / 92 * 30, xb = (x, y) => 80 + x * half(y);
  const py = yb(pitch[1]), px = xb(pitch[0], py), rx = xb(release, 102), sx = 80 + stumps * 16;
  const sideX = 145 - pitch[1] * 135, top = 92 - Math.max(0, height) * 28;
  const f = (n) => n.toFixed(1);
  const inAir = flight !== "none", past = flight !== "none" && flight !== "pitch";
  /* The bounce ripples when the flight reaches it on this clock, not when a ball is opened already past it. */
  const bounced = Motion.useChanged(inAir);
  const ripple = bounced && inAir && !fullToss;
  const lit = struck && past;
  const pyd = pad ? yb(pad[1]) : 0, pxd = pad ? xb(pad[0], pyd) : 0;
  const padSide = pad ? 145 - pad[1] * 135 : 0, padTop = pad ? 92 - Math.max(0, pad[2]) * 28 : 0;
  const stumpCls = "stump" + (lit ? " lit" : "");
  return h("figure", Object.assign({ className: "cm-hawkeye", "aria-label": label, style }, rest),
    h("div", { className: "views" },
      h("figure", null, h("div", null, h("svg", { viewBox: "0 0 160 110", "aria-hidden": "true" },
        h("polygon", { points: "64,14 96,14 126,106 34,106", className: "pitch" }),
        h("line", { x1: 58, y1: 20, x2: 102, y2: 20, className: "crease" }),
        [75, 79, 83].map((x) => h("rect", { key: x, x, y: 4, width: 2.4, height: 13, rx: 1, className: stumpCls })),
        plan ? h("circle", { cx: f(xb(plan[0], yb(plan[1]))), cy: f(yb(plan[1])), r: 7, className: "plan" }) : null,
        inAir ? h("path", { d: "M" + f(rx) + " 102 Q " + f((rx + px) / 2) + " " + f((102 + py) / 2 + 8) + " " + f(px) + " " + f(py), className: "path" }) : null,
        past && !pad ? h("path", { d: "M" + f(px) + " " + f(py) + " L " + f(sx) + " 11", className: "path after" }) : null,
        past && pad ? h("path", { d: "M" + f(px) + " " + f(py) + " L " + f(pxd) + " " + f(pyd), className: "path after" }) : null,
        past && pad ? h("path", { d: "M" + f(pxd) + " " + f(pyd) + " L " + f(sx) + " 11", pathLength: 1, className: "proj" }) : null,
        past && pad ? h("circle", { cx: f(pxd), cy: f(pyd), r: 5, className: "pad" }) : null,
        ripple ? h("circle", { key: "rp" + bounced, cx: f(px), cy: f(py), r: 10, className: "rp" }) : null,
        inAir ? h("circle", { cx: f(px), cy: f(py), r: 3.6, className: "ball" }) : null)), h("figcaption", null, "From behind the bowler")),
      h("figure", null, h("div", null, h("svg", { viewBox: "0 0 160 110", "aria-hidden": "true" },
        h("rect", { x: 6, y: 92, width: 146, height: 5, rx: 1, className: "pitch" }),
        h("line", { x1: 0, y1: 92, x2: 160, y2: 92, className: "ground" }),
        h("rect", { x: 144, y: 64, width: 3, height: 28, rx: 1, className: stumpCls }),
        h("rect", { x: 8, y: 64, width: 3, height: 28, rx: 1, className: "stump far" }),
        inAir ? h("path", { d: "M10 24 Q " + f((10 + sideX) * 0.55) + " 30 " + f(sideX) + " 91", className: "path" }) : null,
        past && !pad ? h("path", { d: "M" + f(sideX) + " 91 Q " + f((sideX + 145) / 2 + 6) + " " + f((91 + top) / 2 - 6) + " 145 " + f(top), className: "path after" }) : null,
        past && pad ? h("path", { d: "M" + f(sideX) + " 91 L " + f(padSide) + " " + f(padTop), className: "path after" }) : null,
        past && pad ? h("path", { d: "M" + f(padSide) + " " + f(padTop) + " L 145 " + f(top), pathLength: 1, className: "proj" }) : null,
        past && pad ? h("circle", { cx: f(padSide), cy: f(padTop), r: 5, className: "pad" }) : null,
        ripple ? h("circle", { key: "rs" + bounced, cx: f(sideX), cy: 91, r: 10, className: "rp" }) : null,
        inAir ? h("circle", { cx: f(sideX), cy: 91, r: 3.6, className: "ball" }) : null)), h("figcaption", null, "Side on"))),
    plan ? h("div", { className: "key" }, h("span", null, h("i"), "The ball"), h("span", null, h("i", { className: "plan" }), "Your plan")) : null,
    caption && caption.beats && caption.beats.length ? (() => {
      const n = caption.beats.length, shown = caption.shown == null ? n : caption.shown;
      return h("p", { className: "say", "aria-live": shown >= n ? "polite" : "off", "aria-atomic": "true" }, caption.beats.map((b, i) =>
        h("span", { key: i, className: (i === n - 1 ? "res " + (caption.tone || "") : "") + (i < shown ? " in" : "") }, b + (i < n - 1 ? " " : ""))));
    })() : null);
}

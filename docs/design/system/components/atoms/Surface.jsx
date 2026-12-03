import React from "react";

/* The ground a part sits on, in five steps, closed:
   - card: --surface-panel, a 1px --border, --radius-large. A block of content on the canvas.
   - panel: --surface-panel with no outline and no corners. A section inside a card, or a rail's body:
     it shares its parent's edge rather than drawing one of its own.
   - raised: --surface-raised, a 1px --border, --radius-medium. A block standing up from a card: a
     chosen tile, a field to fill, the foot of a modal.
   - overlay: --surface-overlay, a 1px --border-strong, --radius-medium. Something above the page: a
     menu, a popover, a modal.
   - outline: no fill, a 1px --border, --radius-medium. A small block that sits on a card and only
     needs its edge: a figure's tile (Tile).
   `padded` gives it --pad-card on every side. `tone` swaps the edge for a state colour (negative or
   warning); the edge carries it, and a word inside should say the state too. The bordered container
   this replaced (K4, 2026-11-17) was this card with that edge, drawn twice. Panel and Tile draw their
   ground through this atom rather than drawing their own. */
/* `glass` (the kit batch from the motion ideation, board Aerial25D, 2026-11-23): a translucent card over the ground in a
   rail, the ground blurred behind it, a larger curve and a soft shadow, all from the component tier (--surface-glass-*).
   Under prefers-reduced-transparency it is drawn opaque, as surface-raised. Cards inside a glass rail (PlayerCard,
   Panel, RuleCard, PitchReport) inherit it from the rail's own styling, not from this part. */
const VARIANTS = ["card", "panel", "raised", "overlay", "outline", "glass"];
const TONES = ["default", "negative", "warning"];

export function Surface({ variant = "card", tone = "default", padded, as = "div", children, className, style, ...rest }) {
  const h = React.createElement;
  const v = VARIANTS.indexOf(variant) >= 0 ? variant : "card";
  const t = tone === "negative" || tone === "warning" ? " edge-" + tone : "";
  return h(as, Object.assign({ className: "cm-surface " + v + t + (padded ? " padded" : "") + (className ? " " + className : ""), style }, rest), children);
}
Surface.variants = VARIANTS;
Surface.tones = TONES;

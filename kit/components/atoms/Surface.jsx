import React from "react";

/* The ground a part sits on, in four steps of elevation, closed:
   - card: --surface-panel, a 1px --border, --radius-large. A block of content on the canvas.
   - panel: --surface-panel with no outline and no corners. A section inside a card, or a rail's body:
     it shares its parent's edge rather than drawing one of its own.
   - raised: --surface-raised, a 1px --border, --radius-medium. A block standing up from a card: a
     chosen tile, a field to fill, the foot of a modal.
   - overlay: --surface-overlay, a 1px --border-strong, --radius-medium. Something above the page: a
     menu, a popover, a modal.
   `padded` gives it --pad-card on every side. Card and Panel are this atom's earlier, wider forms: Card is
   Surface card with a state-coloured edge, Panel is a card with a titled header (a molecule). */
const VARIANTS = ["card", "panel", "raised", "overlay"];

export function Surface({ variant = "card", padded, as = "div", children, className, style, ...rest }) {
  const h = React.createElement;
  const v = VARIANTS.indexOf(variant) >= 0 ? variant : "card";
  return h(as, Object.assign({ className: "cm-surface " + v + (padded ? " padded" : "") + (className ? " " + className : ""), style }, rest), children);
}
Surface.variants = VARIANTS;

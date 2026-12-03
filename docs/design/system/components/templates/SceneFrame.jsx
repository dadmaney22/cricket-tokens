import React from "react";

/* THE SCENE FRAME: the layout of Sit back (docs/pm/sit-back-spec.md section 7.1). The scene fills the window; the
   controls lie over it in glass. A screen may not place things with literal pixels, so the places are this template's.

   Slots, and where they sit:
     scene     fills the whole frame, behind everything: the AerialGround, which a drag turns
     title     top left: the match and what is happening, on its own chip
     controls  top right: the speed, the turn buttons, the Match menu
     dock      down the left
     rail      beside the dock: one GlassRail, or none
     band      along the bottom, the score band and its three cards
     line      under the band: the one-line commentary
     word      centre, over the scene and under the rail and the controls: the big Four, Six or Out; it never takes a click

   THE RAIL AND THE BAND ARE ROWS OF ONE GRID, so the rail always ends a fixed gap above the band, whatever the band's
   height, open or folded, with no measuring and no style written from script. With `maximised` the rail takes the
   window's width less the dock, and the title steps aside. Nothing here moves: a rail's own width animates. */
export function SceneFrame({ scene, title, controls, dock, rail, band, line, word, maximised, label, style, ...rest }) {
  const h = React.createElement;
  return h("div", Object.assign({ className: "cm-sceneframe" + (maximised ? " max" : ""), role: "group", "aria-label": label, style }, rest),
    h("div", { className: "sc-scene" }, scene),
    title && !maximised ? h("div", { className: "sc-title" }, title) : null,
    controls ? h("div", { className: "sc-controls" }, controls) : null,
    dock ? h("div", { className: "sc-dock" }, dock) : null,
    rail ? h("div", { className: "sc-rail" }, rail) : null,
    word ? h("div", { className: "sc-word", "aria-hidden": "true" }, word) : null,
    band || line ? h("div", { className: "sc-foot" }, band, line) : null);
}

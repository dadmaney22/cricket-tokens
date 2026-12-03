import React from "react";

/* What sits under a row of tabs (TabBar, InningsStrip, a page's own Segmented views): the chosen tab's content. When
   `view` changes the new content arrives, fading and rising --motion-rise over --duration-enter
   (docs/pm/motion-direction.md, "Tabs within a screen"), while the tab's rule glides above it. Under reduced motion it
   is drawn in place. It is a plain block (a box that moves needs one), with no space or ink of its own. */
export function TabPanel({ view, children, className, style, ...rest }) {
  const h = React.createElement;
  return h(React.Fragment, null,
    h("div", Object.assign({ key: view, className: "cm-tabpanel" + (className ? " " + className : ""), style }, rest), children));
}

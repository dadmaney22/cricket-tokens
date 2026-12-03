import React from "react";

/* An on/off control. The track is the accent when on; the label sits beside it. Two sizes, closed:
   regular, and small, the quiet switch for a view preference (Simple view), so it does not compete with
   the screen's real decisions. `small` is the earlier way to say size="small", still read. */
export function Switch({ label, checked, disabled, block, size, small: smallFlag, onChange, style, ...rest }) {
  const h = React.createElement;
  const small = size === "small" || (!size && !!smallFlag);
  return h("label", { className: "cm-switch-wrap" + (block ? " block" : "") + (disabled ? " disabled" : "") + (small ? " sm" : ""), style },
    label ? h("span", null, label) : null,
    h("input", Object.assign({ type: "checkbox", role: "switch", className: "cm-sr", checked: !!checked, disabled, onChange }, rest)),
    h("span", { className: "cm-switch" + (checked ? " on" : "") + (small ? " sm" : ""), "aria-hidden": "true" }));
}
Switch.sizes = ["regular", "small"];

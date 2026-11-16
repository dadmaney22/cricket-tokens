import React from "react";

/* One independent yes/no inside a list. A 16px box with a 4px corner; checked fills it mint and draws a
   tick, so the state is a shape, not only a colour. `detail` is a second muted line. */
export function Checkbox({ label, detail, checked, disabled, onChange, style, ...rest }) {
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  return <label className={"cm-cbwrap" + (disabled ? " disabled" : "")} style={style}>
    <input type="checkbox" className="cm-sr" checked={!!checked} disabled={disabled} onChange={onChange} {...rest} />
    <span className={"cm-cb" + (checked ? " on" : "")} aria-hidden="true"><Icon name="check" /></span>
    <span className="t"><span>{label}</span>{detail ? <span className="d">{detail}</span> : null}</span>
  </label>;
}

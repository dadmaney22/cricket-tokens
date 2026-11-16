import React from "react";

/* One attribute. TECHNICAL and PHYSICAL attributes are a graded number 1 to 20; MENTAL and hidden ones
   are a range (`range={[16, 18]}`), because the scouts only know them to a band. The number sits in a dark
   box and its colour steps with the grade (16+ mint, 12 to 15 lime, 8 to 11 white, under 8 muted). `key`
   marks an attribute this role leans on: a mint tint and a 3px mint left edge. `up` is a small triangle
   for a recent rise. The number is always printed, so the colour is the second signal. */
const grade = v => v >= 16 ? "v1" : v >= 12 ? "v2" : v >= 8 ? "v3" : "v4";
export function AttributeRow({ label, value, range, isKey, up, style, ...rest }) {
  const mid = range ? (range[0] + range[1]) / 2 : value;
  return <div className={"cm-at" + (isKey ? " key" : "")} style={style} {...rest}>
    <span>{label}</span>
    <b className={(range ? "rg " : "") + grade(mid)}>{up ? <span className="up">{"▲"}</span> : null}{range ? range[0] + "–" + range[1] : value}</b>
  </div>;
}

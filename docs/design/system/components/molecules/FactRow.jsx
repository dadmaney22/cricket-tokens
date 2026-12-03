import React from "react";

/* The row of facts under a player's name: a micro label, a 15px/600 value, a muted sub-line, divided by
   hairlines. Five fit across the profile header; more than six stops being a row. */
export function FactRow({ facts = [], style, ...rest }) {
  return <div className="cm-facts" style={Object.assign({ gridTemplateColumns: "repeat(" + facts.length + ", auto)" }, style)} {...rest}>
    {facts.map((f, i) => <div className="cm-fact" key={i}>
      <span className="cm-mlab">{f.label}</span>
      <b>{f.value}</b>
      {f.sub ? <span className="s">{f.sub}</span> : null}
    </div>)}
  </div>;
}

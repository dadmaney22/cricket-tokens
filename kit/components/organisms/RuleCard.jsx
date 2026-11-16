import React from "react";

/* A selection rule and whether it is met: a name, a count, a status with a ring-and-glyph, and a one
   line description. States: ok (met), warn (close to breaking), bad (broken). The status is the ring's
   glyph AND a sentence, never colour alone. */
export function RuleCard({ name, count, state = "ok", status, description, selected, style, ...rest }) {
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const g = state === "bad" ? "x" : state === "warn" ? "alert" : "check";
  return <div className="cm-rule" style={style} {...rest}>
    <span className="rad" style={selected ? { borderColor: "var(--accent)" } : undefined} />
    <div style={{ minWidth: 0 }}>
      <div className="nm">{name}</div>
      <div className="row">
        <span className="cnt">{count}</span>
        <span className={"st " + state}><span className="cm-ring"><Icon name={g} /></span>{status}</span>
      </div>
      {description ? <div className="ds">{description}</div> : null}
    </div>
  </div>;
}

import React from "react";

/* A list of roles he could fill, each with a radio to pick it and a star rating of how well he suits it.
   Stars are ability (gold #E3B341 on a grey track), in halves. Each role is the Button atom's row; the picked
   one is a row's selection, with a filled mint radio. */
function Stars({ v }) {
  const out = [];
  for (let i = 1; i <= 5; i++) out.push(v >= i ? <span key={i}>{"★"}</span> : v >= i - 0.5 ? <span key={i} className="h">{"★"}</span> : <span key={i} className="o">{"★"}</span>);
  return <span className="cm-stars" role="img" aria-label={v + " of 5"}>{out}</span>;
}
export function RoleSuitability({ roles = [], value, onChange, style, ...rest }) {
  const { Button, Text } = window.CricketManagerDesignSystem_9ca33b;
  return <div className="cm-roles" style={style} role="radiogroup" aria-label="Role" {...rest}>
    <div className="rh"><Text role="label">Pick</Text><Text role="label">Suits</Text><Text role="label">Role</Text></div>
    {roles.map((r) => <Button key={r.name} variant="row" role="radio" aria-checked={r.name === value} selected={r.name === value}
      className={"cm-role" + (r.name === value ? " on" : "")} onClick={() => onChange && onChange(r.name)}>
      <span className="rad" /><Stars v={r.suits} /><span>{r.name}</span>
    </Button>)}
  </div>;
}

import React from "react";

/* The one action that moves the season on: the Button atom, large (Barlow Condensed 700 at 18px), primary
   mint; alert (warm orange) with a count when a decision is waiting. The count sits in a filled circle,
   and the label says what is waiting (`sub`), so the colour is not alone. */
export function ContinueButton({ label = "Continue", sub, alert, count, disabled, onClick, style, ...rest }) {
  const { Button, Icon } = window.CricketManagerDesignSystem_9ca33b;
  return <Button variant={alert ? "alert" : "primary"} size="large" className="cm-cont" disabled={disabled} onClick={onClick} style={style} {...rest}>
    <span>{label}{sub ? <small>{sub}</small> : null}</span>
    <span className="end">
      {count ? <span className="cnt"><b>{count}</b></span> : null}
      <Icon name="right" size={18} strokeWidth={2.4} />
    </span>
  </Button>;
}

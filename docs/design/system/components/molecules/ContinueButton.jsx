import React from "react";

/* The one action that moves the season on: the Button atom, large (Barlow Condensed 700 at 18px), primary
   mint; alert (warm orange) with a count when a decision is waiting. The count sits in a filled circle,
   and the label says what is waiting (`sub`), so the colour is not alone.

   Motion (docs/pm/motion-direction.md). `working` is the season advancing: { done, total }, the work's own count (or true
   when there is no count yet). The arrow becomes the seam turning (SeamMark), a thin bar along the button's foot fills
   with the work's real progress (--duration-enter), and the button says it is busy. When the count of decisions rises,
   it bumps once, a small rise and settle (--duration-moment, the settle curve); never a loop. Reduced motion: the seam
   still, the bar stepping, the count shown without the bump. */
export function ContinueButton({ label = "Continue", sub, alert, count, disabled, working, onClick, style, ...rest }) {
  const { Button, Icon, SeamMark } = window.CricketManagerDesignSystem_9ca33b;
  /* A bump for each rise in the count, alternating two identical animations so a second rise restarts it. */
  const was = React.useRef(count || 0);
  const bumps = React.useRef(0);
  if ((count || 0) !== was.current) { if ((count || 0) > was.current) bumps.current += 1; was.current = count || 0; }
  const share = working && working.total ? Math.max(0, Math.min(1, working.done / working.total)) : 0;
  return <Button variant={alert ? "alert" : "primary"} size="large" className={"cm-cont" + (working ? " working" : "")} disabled={disabled} aria-busy={working ? true : undefined} onClick={onClick} style={style} {...rest}>
    <span>{label}{sub ? <small>{sub}</small> : null}</span>
    <span className="end">
      {count ? <span className={"cnt" + (bumps.current ? " cm-bump-" + (bumps.current % 2) : "")}><b>{count}</b></span> : null}
      {working ? <SeamMark size={18} /> : <Icon name="right" size={18} strokeWidth={2.4} />}
    </span>
    {working ? <span className="wk" aria-hidden="true"><span style={{ width: share * 100 + "%" }} /></span> : null}
  </Button>;
}

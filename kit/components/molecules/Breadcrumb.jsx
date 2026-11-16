import React from "react";

/* Where you are: Squad > Players > Saud Shakeel. A 12.5px line under the header, chevrons in mint, the
   last item in the primary text colour. It sits on the canvas, with a hairline under it. A string is a
   label; { label, value } names the screen it goes back to.

   The game frame (X-33, 2026-11-03): the trail is the PATH TAKEN, not the item's home, so a profile
   opened from a scorecard reads Series > Fixtures > 1st Test > Saud Shakeel. Every crumb but the last is
   a link back to that screen (the Link atom's on-name form: the line's own type, accent on hover) and
   calls onNavigate with its value, or its label. Past `max` crumbs (4) the middle ones fold into an
   ellipsis, so the trail keeps to one line at 1280: the first crumb, the ellipsis, the last two. The
   ellipsis is a link too, named "Show 3 more"; pressed, the whole trail shows in place and focus stays
   on the crumb that took its place. Nothing opens over the screen for it. */
export function Breadcrumb({ trail = [], onNavigate, max = 4, style, ...rest }) {
  const { Icon, Link } = window.CricketManagerDesignSystem_9ca33b;
  const [open, setOpen] = React.useState(false);
  const items = trail.map(t => typeof t === "string" ? { label: t } : t);
  const fold = !open && items.length > max;
  const shown = fold ? [items[0], null].concat(items.slice(items.length - (max - 2))) : items;
  const hidden = items.length - max + 1;
  return <nav className="cm-crumb" aria-label="Breadcrumb" style={style} {...rest}>
    {shown.map((item, i) => {
      const last = i === shown.length - 1;
      return <React.Fragment key={i}>
        {i > 0 ? <Icon name="right" size={12} /> : null}
        {item === null
          ? <Link variant="on-name" aria-label={"Show " + hidden + " more"} aria-expanded={false} onClick={() => setOpen(true)}>…</Link>
          : last
          ? <b aria-current="page">{item.label}</b>
          : <Link variant="on-name" onClick={() => onNavigate && onNavigate(item.value || item.label)}>{item.label}</Link>}
      </React.Fragment>;
    })}
  </nav>;
}

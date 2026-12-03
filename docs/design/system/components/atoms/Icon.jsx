import React from "react";

/* The 24px line icon set, copied verbatim from the concept's shared chrome (33) from the Hub concept's own sprite (11 more), and the match-day conditions set with a medal (14 more, P2-07), and one glyph per player role, role-* (11, P2-07), and the drag grip (phase G2, the boards' md.css grip, six dots), and a contract (P2-02, the hub's Contracts sender: a page with its corner turned and a signature, so it is never mistaken for edit's pencil): 1.7px stroke, round caps
   and joins, no fill, currentColor. They are drawn at 16px by default (--icon-size) and at 12px in
   dropdown carets and nav; never below 11px. An icon never carries meaning alone: it sits beside a
   word, or has a label. Add a name here only when the concept draws it. */
const ICONS = {
  left: '<path d="M15 6l-6 6 6 6"/>',
  right: '<path d="M9 6l6 6-6 6"/>',
  down: '<path d="M6 9l6 6 6-6"/>',
  up: '<path d="M6 15l6-6 6 6"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  shrink: '<path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/>',
  minus: '<path d="M5 12h14"/>',
  bell: '<path d="M6 16V11a6 6 0 0112 0v5l1.5 2h-15zM10 20.5h4"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M5.6 18.4l1.8-1.8M16.6 7.4l1.8-1.8"/>',
  users: '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 19c.6-3.3 2.8-5 5.5-5s4.9 1.7 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 14c2.3 0 4 1.4 4.5 4"/>',
  user: '<circle cx="12" cy="8" r="3.6"/><path d="M5 20c.8-3.8 3.6-6 7-6s6.2 2.2 7 6"/>',
  heart: '<path d="M12 19.5s-7.5-4.6-7.5-10A4 4 0 0112 7a4 4 0 017.5 2.5c0 5.4-7.5 10-7.5 10z"/>',
  smile: '<circle cx="12" cy="12" r="8.5"/><path d="M8.5 14c1 1.4 2.2 2 3.5 2s2.5-.6 3.5-2M9 9.8v.2M15 9.8v.2"/>',
  ball: '<circle cx="12" cy="12" r="7.5"/><path d="M8 5.5c2.5 3.5 2.5 9.5 0 13M16 5.5c-2.5 3.5-2.5 9.5 0 13"/>',
  bat: '<path d="M14.5 3.5l6 6-9 9a2.5 2.5 0 01-3.5 0l-2.5-2.5a2.5 2.5 0 010-3.5zM6.5 14.5L3 18l3 3 3.5-3.5"/>',
  gloves: '<path d="M7 20v-7.5L5 8.5a1.3 1.3 0 012.2-1.3L9 10V5a1.3 1.3 0 012.6 0v5V4a1.3 1.3 0 012.6 0v6-4.5a1.3 1.3 0 012.6 0V14c0 3.5-2 6-5 6z"/>',
  dumb: '<path d="M6 8v8M9 6v12M15 6v12M18 8v8M9 12h6M3 10v4M21 10v4"/>',
  trophy: '<path d="M8 4h8v5a4 4 0 01-8 0zM8 6H4.5c0 3 1.5 4.5 3.7 4.8M16 6h3.5c0 3-1.5 4.5-3.7 4.8M12 13v4M8.5 20h7M9.5 17h5v3h-5z"/>',
  clip: '<rect x="5" y="5" width="14" height="16" rx="2"/><path d="M9 3.5h6v3H9zM8.5 12h7M8.5 16h5"/>',
  compare: '<rect x="3.5" y="5" width="7" height="14" rx="1.5"/><rect x="13.5" y="5" width="7" height="14" rx="1.5"/>',
  alert: '<path d="M12 4l9 16H3zM12 10v4.5M12 17.2v.1"/>',
  undo: '<path d="M9 7L4.5 11.5 9 16M5 11.5h9.5a5 5 0 010 10H12"/>',
  play: '<path d="M8 5.5v13l10-6.5z"/>',
  pause: '<path d="M8.5 5.5v13M15.5 5.5v13"/>',
  skip: '<path d="M6 6l8 6-8 6zM17 6v12"/>',
  field: '<ellipse cx="12" cy="12" rx="8.5" ry="8"/><rect x="11" y="8.5" width="2" height="7" rx=".5"/><circle cx="7" cy="9" r=".8"/><circle cx="17" cy="9" r=".8"/><circle cx="8" cy="16" r=".8"/><circle cx="16" cy="15.5" r=".8"/>',
  plan: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8 9l2 2 4-4M8 15h8"/>',
  swap: '<path d="M7 5L4 8l3 3M4 8h13M17 13l3 3-3 3M20 16H7"/>',
  dchk: '<path d="M2.5 12.5l4.5 4.5 9-9.5M12 16.5l1 .5 9-9.5"/>',
  dots: '<circle cx="5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="19" cy="12" r="1.2"/>',
  chat: '<path d="M5 5h14v10H10l-5 4z"/>',
  whistle: '<circle cx="9" cy="14" r="5"/><path d="M12.5 10.5L20 6v4l-5 2.2M5 6l1.5 2"/>',
  medic: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  mic: '<rect x="9" y="3.5" width="6" height="10" rx="3"/><path d="M6 11a6 6 0 0012 0M12 17v3.5M9 20.5h6"/>',
  scope: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2M11 8v6M8 11h6"/>',
  plane: '<path d="M3 13l18-7-5 14-3.5-5.5zM12.5 14.5L21 6"/>',
  bed: '<path d="M3 18V7M3 14h18v4M21 14v-2.5A2.5 2.5 0 0018.5 9H11v5M7 11.5a1.5 1.5 0 100-.01"/>',
  news: '<rect x="3.5" y="5" width="13" height="14" rx="1.5"/><path d="M16.5 9H20v8.5a1.5 1.5 0 01-3 0M7 9h6M7 12.5h6M7 16h4"/>',
  cal: '<rect x="4" y="5.5" width="16" height="14" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6L7 7M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4"/>',
  "part-cloud": '<path d="M8.5 8.5A3.5 3.5 0 0114.8 7"/><path d="M4.8 6.3l1 1M9.5 3.2v1.4M3.2 10.5h1.4"/><path d="M8.5 19.5h8.5a3.4 3.4 0 00.4-6.8 4.8 4.8 0 00-9.2 1.3 2.8 2.8 0 00.3 5.5z"/>',
  cloud: '<path d="M7 18.5h10a4 4 0 00.6-7.95A5.5 5.5 0 006.9 11 3.75 3.75 0 007 18.5z"/>',
  rain: '<path d="M7 14.5h10a3.8 3.8 0 00.6-7.55A5.2 5.2 0 006.9 7.3 3.6 3.6 0 007 14.5z"/><path d="M8.5 17.5l-1 2.5M12.5 17.5l-1 2.5M16.5 17.5l-1 2.5"/>',
  "bad-light": '<path d="M3 17h18M6.5 17a5.5 5.5 0 0111 0M12 6.5V8.5M5.2 9.7l1.2 1.2M18.8 9.7l-1.2 1.2M8 20.5h8"/>',
  swing: '<path d="M5 19c2-9 8-13 14-13"/><path d="M15 3.5L19 6l-2.5 4"/>',
  seam: '<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v15M9.6 7.2l1.2.6M9.3 10.4h1.4M9.3 13.6h1.4M9.6 16.8l1.2-.6M14.4 7.2l-1.2.6M14.7 10.4h-1.4M14.7 13.6h-1.4M14.4 16.8l-1.2-.6"/>',
  turn: '<path d="M19 12a7 7 0 11-2.05-4.95"/><path d="M19.5 4v4h-4"/>',
  bounce: '<path d="M3.5 5L10 17.5 20.5 9"/><path d="M3 20.5h18"/>',
  cracks: '<path d="M4 6l4 3-1 4 4 2 1 5M11 15l5-2 3 3M8 9l4-3 2 3"/>',
  thermometer: '<path d="M10 14.5V5a2 2 0 014 0v9.5a4 4 0 11-4 0z"/><path d="M12 9v7"/>',
  wind: '<path d="M3 9h11a2.5 2.5 0 10-2.5-2.5M3 13h15a2.5 2.5 0 11-2.5 2.5M3 17h7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  medal: '<circle cx="12" cy="9" r="5.5"/><path d="M12 6.4l.9 1.8 2 .3-1.45 1.4.35 2-1.8-.95-1.8.95.35-2L9.1 8.5l2-.3zM8.6 13.6L7 21l5-2.6 5 2.6-1.6-7.4"/>',
  "role-opener": '<path d="M15.5 5.5l3 3-8.5 8.5a1.8 1.8 0 01-2.5 0l-.5-.5a1.8 1.8 0 010-2.5zM7 14.5l-3.5 3.5 2 2L9 16.5"/><path d="M3 4.5h6M6.5 2.5L9 4.5 6.5 6.5"/>',
  "role-batter": '<path d="M15 4l5 5-9.5 9.5a2 2 0 01-2.8 0l-1.2-1.2a2 2 0 010-2.8zM6.5 15.5L3 19l2 2 3.5-3.5"/>',
  "role-keeper": '<path d="M8 7v13M12 7v13M16 7v13M7 5.5h4.5M12.5 5.5H17"/>',
  "role-spin-allrounder": '<path d="M12.5 3.5l3.5 3.5-6.5 6.5a1.5 1.5 0 01-2.1 0l-1.4-1.4a1.5 1.5 0 010-2.1zM6 11.5L3 14.5l1.5 1.5 3-3"/><circle cx="17" cy="17" r="2.6"/><path d="M21.5 17a4.5 4.5 0 01-7.6 3.2M21.6 14.3v2.7h-2.7"/>',
  "role-pace-allrounder": '<path d="M12.5 3.5l3.5 3.5-6.5 6.5a1.5 1.5 0 01-2.1 0l-1.4-1.4a1.5 1.5 0 010-2.1zM6 11.5L3 14.5l1.5 1.5 3-3"/><circle cx="18" cy="17.5" r="3"/><path d="M10.5 15.5h3.5M10 18.5h4"/>',
  "role-left-arm-spin": '<circle cx="12" cy="12" r="4"/><path d="M4.5 12a7.5 7.5 0 102.2-5.3"/><path d="M4.2 3.8v3.4h3.4"/><path d="M11 10.5v3h2.5"/>',
  "role-swing-bowler": '<circle cx="16" cy="9" r="4.5"/><path d="M3 20c4.5 0 8-3 9.5-7.5"/>',
  "role-fast-bowler": '<circle cx="15.5" cy="12" r="5"/><path d="M2.5 9h6M2 12h6.5M2.5 15h6"/>',
  "role-off-spin": '<circle cx="12" cy="12" r="4"/><path d="M19.5 12a7.5 7.5 0 11-2.2-5.3"/><path d="M19.8 3.8v3.4h-3.4"/>',
  "role-leg-spin": '<circle cx="12" cy="12" r="4"/><path d="M4.5 12a7.5 7.5 0 102.2-5.3"/><path d="M4.2 3.8v3.4h3.4"/>',
  "role-seam-bowler": '<circle cx="12" cy="12" r="7.5"/><path d="M12 4.5v15M9.5 8h1.6M9.5 12h1.6M9.5 16h1.6M12.9 8h1.6M12.9 12h1.6M12.9 16h1.6"/>',
  "conditions": '<circle cx="17" cy="6.5" r="2.5"/><path d="M17 2v1M21.5 6.5h-1M20.2 3.3l-.7.7"/><path d="M9 9h4l3.5 12h-11z"/><path d="M7 16h8"/>',
  "reset": '<path d="M4 12a8 8 0 108-8 8 8 0 00-6 2.7"/><path d="M4 4v4h4"/>',
  "list": '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
  "grid": '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
  "trend": '<path d="M4 17l5-5 4 3 7-8"/><path d="M15 7h5v5"/>',
  "fall": '<path d="M6 15l6 6 6-6M12 3v18"/>',
  "edit": '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  "contract": '<path d="M6.5 3.5h7.5l4 4v13h-11.5z"/><path d="M14 3.5v4h4"/><path d="M9.5 11.5h5M9.5 17c1-1.6 2-1.6 2.5 0s1.5 1.6 2.5 0"/>',
  "link": '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
  "lines": '<path d="M4 6h16M4 12h10M4 18h6"/>',
  "target": '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  "grip": '<circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/>'
};
/* Four sizes, each a token: caret 12 (a dropdown's caret, a nav arrow), small 13 (a status mark, a
   check's tick, the icon in a small button), default 16, tile 20 (a tile or an empty state). A number
   is still read, for the parts phase C has not moved onto a size name yet. */
const SIZES = { caret: "var(--icon-size-caret, 12px)", small: "var(--icon-size-small)", default: "var(--icon-size)", tile: "var(--icon-size-tile, 20px)" };
export function Icon({ name, size, label, strokeWidth, style, className, ...rest }) {
  const inner = ICONS[name];
  if (!inner) return null;
  const px = typeof size === "number" ? size : SIZES[size];
  const s = Object.assign({}, px ? { width: px, height: px } : null, strokeWidth ? { strokeWidth } : null, style);
  return <svg viewBox="0 0 24 24" className={"cm-i" + (className ? " " + className : "")} style={s}
    role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}
    dangerouslySetInnerHTML={{ __html: inner }} {...rest} />;
}
Icon.names = Object.keys(ICONS);
Icon.sizes = Object.keys(SIZES);

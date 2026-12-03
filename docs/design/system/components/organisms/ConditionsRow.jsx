import React from "react";

/* The day's conditions in one line, "Conditions  Sunny, swing a little", which opens the full reading.
   The line is a quiet small Button; the icon is the sky, and the word carries it.

   The reading opens as the kit's Popover (review item 37, 2026-11-23), drawn by Popover's own rules in bundle.css
   (`cm-popover`, its head and body) as SearchResults is, so there is one Popover look without an organism reaching
   sideways for another: titled "Conditions" and nothing else, the rows as KeyValues (Sky, Ball, Swing, Seam, Turn,
   Bounce, as the board Conditions lists them: the swing and the seam as words a bowler reads, "A little", never a
   figure). `session` and `note` are still accepted and no longer drawn (the board has neither). It floats over the panels below, anchored --space-2 under the row and
   --conditions-popover-width wide, so the card the row sits in keeps its height and nothing on the screen moves;
   a card that clips its overflow does not clip it (it is position: fixed, measured from the row). This is the
   part's own behaviour: no screen draws the overlay.

   Keyboard (a non-modal dialog): the popover takes focus when the button opens it; Escape, the button again, or
   a click outside calls `onToggle` to close it, and focus goes back to the button. */
export function ConditionsRow({ summary, icon, open = false, onToggle, details = [], session, note, style, ...rest }) {
  const h = React.createElement;
  const { Button, Icon, KeyValues, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const row = React.useRef(null);
  const float = React.useRef(null);
  const box = React.useRef(null);
  Keyboard.useDialog(box, { active: open, onClose: onToggle });

  /* Placed after every render while open, under the row, kept inside the viewport. The float's containing block
     is the viewport unless an ancestor is transformed, so the first placement is measured and corrected. */
  const place = React.useCallback(() => {
    const r = row.current, f = float.current;
    if (!r || !f) return;
    /* --space-2, read once per document: a computed style is costly and this runs on every scroll while open. */
    const doc = f.ownerDocument;
    if (doc.__cmCondGap == null) doc.__cmCondGap = parseFloat(getComputedStyle(doc.documentElement).getPropertyValue("--space-2")) || 4;
    const gap = doc.__cmCondGap;
    const at = r.getBoundingClientRect();
    f.style.left = "0px"; f.style.top = "0px";
    const vw = document.documentElement.clientWidth || window.innerWidth;
    const left = Math.max(gap, Math.min(at.left, vw - f.offsetWidth - gap));
    const origin = f.getBoundingClientRect();
    f.style.left = left - origin.left + "px";
    f.style.top = at.bottom + gap - origin.top + "px";
  }, []);
  React.useLayoutEffect(() => { if (open) place(); });
  React.useEffect(() => {
    if (!open) return undefined;
    const outside = (e) => {
      if (row.current && row.current.contains(e.target)) return;
      if (float.current && float.current.contains(e.target)) return;
      if (onToggle) onToggle();
    };
    document.addEventListener("mousedown", outside, true);
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      document.removeEventListener("mousedown", outside, true);
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, onToggle, place]);

  return h("div", Object.assign({ ref: row, className: "cm-cond", style }, rest),
    h(Button, { variant: "quiet", size: "small", className: "cm-condbtn", "aria-haspopup": "dialog", "aria-expanded": open ? "true" : "false", onClick: onToggle },
      icon || null, h("span", null, "Conditions"), h("b", null, summary), h(Icon, { name: open ? "up" : "down", size: "caret" })),
    open ? h("div", { ref: float, className: "cm-condfloat" },
      h("div", { ref: box, tabIndex: -1, className: "cm-popover", role: "dialog", "aria-label": "Conditions" },
        // The head is the word alone and the body the reading alone (board Conditions, 2026-11-23): Escape, the row
        // again or a click elsewhere closes it, so it draws no close of its own. `session` and `note` are not drawn.
        h("div", { className: "hd" }, h("b", null, "Conditions")),
        h("div", { className: "bd" },
          h(KeyValues, { items: details.map(([key, value]) => ({ key, value })) })))) : null);
}

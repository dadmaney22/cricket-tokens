import React from "react";

/* One question, a few exclusive answers, the answer always on show: a track of SegmentItem atoms. One tab
   stop with arrow keys inside it. The selected segment is filled mint with dark ink and 600 weight; the
   others are bordered and quiet. The selected state is a fill AND a weight change, so it survives
   greyscale. Options may be icons (list or grid): each then carries its label as its accessible name and
   tooltip, and the group draws as two small quiet buttons rather than a bar.

   An option with a `reason` is greyed with it (SegmentItem's `reason`, P2-10, U4): the arrow keys stop on it
   so its reason is heard, but never choose it; a `disabled` option is passed over. */
/* The two forms (the kit batch from the motion ideation, decided 2026-11-23): "boxed", the bordered track of today, and
   "pill", a rounded track on a faint ground with rounded segments and a soft glow under the chosen one (board Aerial25D).
   The boxed form is the default. The user may later make pills the only form, which is a change of this one constant,
   so no screen names the default. */
const DEFAULT_VARIANT = "boxed";
const VARIANTS = ["boxed", "pill"];

export function Segmented({ options = [], value, onChange, label, fill, variant = DEFAULT_VARIANT, style, ...rest }) {
  const h = React.createElement;
  const { SegmentItem } = window.CricketManagerDesignSystem_9ca33b;
  const items = options.map((o) => typeof o === "string" ? { value: o, label: o } : o);
  const icons = items.length > 0 && items.every((o) => o.icon);
  const idx = Math.max(0, items.findIndex((o) => o.value === value));
  const key = (e, i) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    for (let k = 1; k <= items.length; k++) {
      const n = (i + d * k + items.length * k) % items.length;
      if (!items[n].disabled) { if (!items[n].reason) onChange && onChange(items[n].value); const b = e.currentTarget.parentNode.children[n]; b && b.focus(); break; }
    }
  };
  return h("div", Object.assign({ role: "radiogroup", "aria-label": label, className: "cm-seg" + (fill ? " fill" : "") + (icons ? " icons" : "") + ((VARIANTS.indexOf(variant) >= 0 ? variant : DEFAULT_VARIANT) === "pill" ? " pill" : ""), style }, rest),
    items.map((o, i) => h(SegmentItem, { key: o.value, label: o.label, icon: o.icon, selected: o.value === value, disabled: o.disabled, reason: o.reason,
      tabIndex: i === idx ? 0 : -1, onClick: () => onChange && onChange(o.value), onKeyDown: (e) => key(e, i) })));
}
Segmented.variants = VARIANTS;

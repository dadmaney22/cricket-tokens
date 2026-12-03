import React from "react";

/* The second level: the screens inside the area the rail has chosen. A tab row rather
   than more rail entries, because these change as the area changes and a rail that
   reorders itself is a rail nobody learns.

   Each tab is the SegmentItem atom: the tab kind (the display face, mixed case) in the
   compact row, the page kind (Inter at body size) in a screen's own row. The selected
   tab is marked by an accent rule under it AND by ink colour — the rule is the
   non-colour channel. A count is the accent pill Tag.

   `external` marks a screen that opens in its own window, as the source's Avalonia
   views do for a couple of surfaces: the Icon atom's link mark, and the tab's title
   says so.

   Keyboard (the tabs pattern, as InningsStrip's, X-40): a tablist of the SegmentItem's tab form, one tab stop on the
   chosen tab (the first when none is). Left and Right move to the next tab and choose it, going round at the ends; Home
   and End choose the first and last. An `external` tab is focused and not chosen by the arrows, because choosing it
   opens a window: Enter, Space or a press does. `aside` stands outside the tablist.

   Motion (docs/pm/motion-direction.md): the accent rule glides to the chosen tab over --duration-move, measured after
   layout (Motion.useIndicator); under reduced motion it jumps. The content under a row of tabs fades and rises in a
   TabPanel. */

export function TabBar({ tabs = [], value, onChange, aside, size, label = "Sections", style, ...rest }) {
  const h = React.createElement;
  const { Tag, Icon, SegmentItem, Keyboard, Motion } = window.CricketManagerDesignSystem_9ca33b;
  const nav = Keyboard.useRoving({ selector: '[role="tab"]', orientation: "horizontal", wrap: true, follow: true }, {});
  const row = React.useRef(null);
  Motion.useIndicator(row, ".cm-segitem.on", value);
  const page = size === "page";
  const items = tabs.map((t) => (typeof t === "string" ? { value: t, label: t } : t));

  return h("div", Object.assign({ ref: row, className: "cm-tabbar" + (page ? " page" : ""), style }, rest),
    h("div", Object.assign({ className: "tabs", role: "tablist", "aria-label": label }, nav),
      items.map((t) => h(SegmentItem, { key: t.value, kind: page ? "page" : "tab", option: true, label: t.label, selected: t.value === value,
        title: t.external ? t.label + " (opens in its own window)" : undefined, "data-manual": t.external ? true : undefined,
        onClick: () => onChange && onChange(t.value) },
        t.label,
        t.count ? h(Tag, { shape: "pill", tone: "accent" }, t.count) : null,
        t.external ? h(Icon, { name: "link", size: "caret" }) : null))),
    aside ? h("div", { className: "aside" }, aside) : null);
}

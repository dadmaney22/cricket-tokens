import React from "react";

/* The second level: the screens inside the area the rail has chosen. A tab row rather
   than more rail entries, because these change as the area changes and a rail that
   reorders itself is a rail nobody learns.

   Each tab is the SegmentItem atom: the tab kind (the display face, mixed case) in the
   compact row, the page kind (Inter at body size) in a screen's own row. The selected
   tab is marked by an accent rule under it AND by ink colour — the rule is the
   non-colour channel. A count is the accent Chip.

   `external` marks a screen that opens in its own window, as the source's Avalonia
   views do for a couple of surfaces: the Icon atom's link mark, and the tab's title
   says so. */

export function TabBar({ tabs = [], value, onChange, aside, size, style, ...rest }) {
  const { Chip, Icon, SegmentItem } = window.CricketManagerDesignSystem_9ca33b;
  const page = size === "page";
  const items = tabs.map((t) => (typeof t === "string" ? { value: t, label: t } : t));

  return (
    <div className={"cm-tabbar" + (page ? " page" : "")} style={style} {...rest}>
      {items.map((t) => (
        <SegmentItem key={t.value} kind={page ? "page" : "tab"} label={t.label} selected={t.value === value}
          title={t.external ? t.label + " (opens in its own window)" : undefined}
          onClick={() => onChange && onChange(t.value)}>
          {t.label}
          {t.count ? <Chip tone="accent">{t.count}</Chip> : null}
          {t.external ? <Icon name="link" size="caret" /> : null}
        </SegmentItem>
      ))}
      {aside ? <div className="aside">{aside}</div> : null}
    </div>
  );
}

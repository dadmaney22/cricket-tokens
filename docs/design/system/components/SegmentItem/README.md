# SegmentItem

One answer in a one-of-several choice: the atom the Segmented molecule lines up (text or icon), and the tab of a tab row (tab or page).

```jsx
<SegmentItem label="Plans" selected />
<SegmentItem label="Matchups" icon="grid" />
<SegmentItem kind="tab" label="Team sheet" selected />
<SegmentItem kind="page"><Roundel code="PAK" size="small" />PAK 1st</SegmentItem>
```

Four kinds. `text` shows its label; `icon` (given `icon`) shows an Icon at `small` and carries its label as its accessible name and tooltip. A selected text item is the solid accent at 600, so the answer reads at a glance and in greyscale; a selected icon item takes the shared selection fill. Either is a radio (`role="radio"`, `aria-checked`); the group around it owns the one tab stop and the arrow keys. `tab` is a tab in an area's tab row (TabBar), in the display face at `--font-caption`; `page` is a tab inside a page (the innings strip), in the body face at `--font-body`. A selected tab is a 2px `--accent` rule under it, over the row's own border, with `--text-primary` ink (and 600 for `page`): the rule is the non-colour channel. A tab carries `aria-current="page"` and may hold more than its label as children (a roundel, a count). **In a bound list**, `option`: tabs made from data whose one selection the list owns (`role="tablist"` around them, the arrow keys moving along it: the innings strip) are `role="tab"` with `aria-selected` instead of buttons with `aria-current`, drawn exactly as their kind. In the app: the segmented group's items, the tab rows' tabs, and a bound list's generated tabs (`atoms:ItemList`, kind `Page`).

**Greyed with a reason (P2-10, Series, U4, 2026-11-03).** `reason` is U0's P3 rule for an answer that exists but cannot be chosen now: the item is drawn at the disabled opacity and **stays focusable** (`aria-disabled`, not `disabled`), its reason is its tooltip and the end of its accessible name ("Last season, unavailable. No season before 2026 in this career."), and pressing it does nothing. It is never hidden. Statistics' period filter uses it in a career's first season; `disabled` stays for an item with nothing to say. In the app: the segmented item's `IsEnabled` stays true, with `AutomationProperties.HelpText` the reason, as the header band's greyed areas do.

## Selection's second signal (K3, X-35)

The current area (header band) is underlined as well as in the accent, and a selected icon item has an accent bar along its bottom edge as well as the fill: selection is never hue alone.

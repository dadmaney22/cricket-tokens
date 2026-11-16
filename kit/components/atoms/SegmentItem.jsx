import React from "react";

/* One answer in a one-of-several choice: the atom the Segmented molecule lines up, and the tab of a tab
   row. Five kinds, closed:
   - text shows its label; selected, it fills with the accent and goes to 600, so the answer reads at a
     glance and in greyscale.
   - icon shows an Icon and carries its label as its accessible name and tooltip (a list or grid view
     toggle); selected, it takes the shared selection fill.
   - tab is a tab in an area's tab row (TabBar), in the display face; page is a tab inside a page (the
     innings strip, a page's own tabs), in the body face. Selected, either is marked by an accent rule
     under it AND by ink and weight: the rule is the non-colour channel.
   - area is an area of the game in the header band's nav (Barlow Condensed 700 at the nav size); the
     current one is in the accent.
   The kind is `icon` when an icon is given and `text` otherwise, unless `kind` says tab, page or area.

   A text or icon item is a radio (role="radio", aria-checked): the group around it owns the one tab stop
   and the arrow keys. A tab says which page is current (aria-current="page"). Hover, focus and disabled
   are the shared states. A tab may carry more than its label (a roundel, a count): pass it as children.

   `option` is a tab inside a bound list: tabs made from data whose one selection the list owns
   (role="tablist" around them; the arrow keys move along it), as the innings strip's are. The tab is then
   role="tab" with aria-selected, instead of a button with aria-current. It draws exactly as its kind.

   `reason` greys an item that exists but cannot be chosen now, and says why (P2-10, U4, 2026-11-03: the
   pattern U0 set for the header band, P3): drawn at the disabled opacity and STILL focusable, aria-disabled
   rather than disabled, the reason its tooltip and the end of its accessible name ("Last season,
   unavailable. No season before 2026 in this career."). It is never hidden, and pressing it does nothing.
   `disabled` stays for an item with nothing to say. */
const KINDS = ["text", "icon", "tab", "page", "area"];

export function SegmentItem({ label, icon, kind, selected, disabled, reason, option, onClick, children, className, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const k = kind === "tab" || kind === "page" || kind === "area" ? kind : icon ? "icon" : "text";
  const tabbed = k === "tab" || k === "page" || k === "area";
  const a11y = option
    ? { role: "tab", "aria-selected": !!selected }
    : tabbed
    ? { "aria-current": selected ? "page" : undefined }
    : { role: "radio", "aria-checked": !!selected };
  const grey = !!reason && !disabled;
  const named = grey ? label + ", unavailable. " + reason : k === "icon" ? label : undefined;
  return h("button", Object.assign({ type: "button", disabled, onClick: grey ? undefined : onClick,
    className: "cm-segitem cm-st " + k + (selected ? " on" : "") + (className ? " " + className : ""),
    "aria-disabled": grey || undefined, "aria-label": named, title: grey ? reason : k === "icon" ? label : undefined, style }, a11y, rest),
    k === "icon" ? h(Icon, { name: icon, size: "small" }) : children != null ? children : label);
}
SegmentItem.kinds = KINDS;

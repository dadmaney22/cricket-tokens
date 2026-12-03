import React from "react";

/* A PLACEHOLDER, AND IT SAYS SO.

   There are no portrait assets anywhere in the source, so a face gets a neutral mark and the player's
   initials, deliberately generic. It is not a likeness and is not pretending to be one.

   Two kinds and three sizes, closed (the plan's Avatar atom; the component keeps its name):
   - initials: the silhouette on a tinted disc, the initials beneath it. For rows and lists.
   - photo: the portrait slot of a card head or a profile: a 2px ring in the team colour holding the
     picture when `src` is given, the initials until then.
   - size row (--avatar-initials, 26), card (--avatar-photo, 52), profile (--avatar-profile, 56).

   A pixel `size` is the earlier prop, still read. Replace the marks when real portraits exist; every
   part that shows a face calls this. */
const SIZES = { row: "var(--avatar-initials)", card: "var(--avatar-photo)", profile: "var(--avatar-profile, 56px)" };

export function PlayerAvatar({ name = "", kind = "initials", size = "row", initials, src, style, ...rest }) {
  const h = React.createElement;
  const marks = initials || name.split(/\s+/).map((p) => p[0]).filter(Boolean).slice(0, 2).join("");
  const px = typeof size === "number" ? size + "px" : SIZES[size] || SIZES.row;
  const small = typeof size === "number" ? size <= 22 : size === "row";
  if (kind === "photo") {
    return h("span", Object.assign({ className: "cm-avatar photo", title: name, style: Object.assign({ "--av": px }, style) }, rest),
      src ? h("img", { src, alt: name }) : h("span", { className: "ini" }, marks));
  }
  return h("span", Object.assign({ className: "cm-avatar initials" + (small ? " is-small" : ""), title: name, style: Object.assign({ "--av": px }, style) }, rest),
    h("svg", { viewBox: "0 0 26 26", "aria-hidden": "true", className: "sil" },
      h("circle", { cx: "13", cy: "10", r: "4.2", fill: "currentColor" }),
      h("path", { d: "M4.5 25c0-4.7 3.8-8.5 8.5-8.5s8.5 3.8 8.5 8.5z", fill: "currentColor" })),
    h("span", { className: "ini" }, marks));
}
PlayerAvatar.kinds = ["initials", "photo"];
PlayerAvatar.sizes = ["row", "card", "profile"];

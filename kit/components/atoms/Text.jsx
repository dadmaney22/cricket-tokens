import React from "react";

/* Every piece of type a screen sets, as one of fourteen roles and seven tones, so no part sets a size, a
   face or a grey by hand. The role is the size, face, weight and line; the tone is the colour. A role
   carries its usual tone (a label is muted, a caption secondary), so most uses name only the role.

   headline is the one story a screen leads with (the Hub's lead, the toss's call: --font-headline, 38px),
   and name a title set in the name face (a fixture, a message's subject: --font-name, 20px); both are the
   display face, added by the user's decision of 2026-10-30, where the app had drawn them as classes no
   role named.

   The display-face roles (display, headline, name, mini-title, figure, score) take --line-display rather than a line
   equal to their size: Barlow Condensed's descenders drop below the em box, and a line of 1 clips the
   "g" of "Bowling" (the visual sweep, 2026-10-28).

   A <b> inside a role is that role's emphasis: 600, with tabular lining figures, because what a part
   emphasises in a line is nearly always its number ("47 available", a count of 11).

   `kind` is the earlier five-style API (eyebrow, caption, note, secondary, muted), kept so the parts
   that still use it draw unchanged until phase C moves them onto roles. */
const ROLES = ["display", "headline", "name", "title", "heading", "mini-title", "body", "small", "caption", "note", "label", "micro", "figure", "score"];
const TONES = ["primary", "secondary", "muted", "accent", "positive", "warning", "negative"];
const USUAL = { caption: "secondary", small: "secondary", note: "muted", label: "muted", micro: "muted" };
const KINDS = { eyebrow: 1, caption: 1, note: 1, secondary: 1, muted: 1 };

export function Text({ role, tone, kind, as = "span", children, className, style, ...rest }) {
  const h = React.createElement;
  const extra = className ? " " + className : "";
  if (!role && kind) {
    return h(as, Object.assign({ className: "cm-text " + (KINDS[kind] ? kind : "caption") + extra, style }, rest), children);
  }
  const r = ROLES.indexOf(role) >= 0 ? role : "body";
  const t = TONES.indexOf(tone) >= 0 ? tone : (USUAL[r] || "primary");
  return h(as, Object.assign({ className: "cm-t " + r + " tone-" + t + extra, style }, rest), children);
}
Text.roles = ROLES;
Text.tones = TONES;

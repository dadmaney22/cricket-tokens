import React from "react";

const field = {
  width: "100%", fontFamily: "var(--font-sans)", fontSize: "var(--font-body)",
  lineHeight: "var(--line-body)", padding: "var(--pad-control)",
  background: "var(--surface-sunken)", color: "var(--text-primary)",
  border: "var(--border-width) solid var(--border)",
  borderRadius: "var(--radius-medium)", transition: "var(--transition-control)",
};

/* A focused text box tints its border with the accent, because the caret is
   accent-coloured and the two should agree. That is NOT the focus ring: this fires on
   a mouse click too, and at 45% opacity it is a tint rather than an indicator. The
   ring proper comes from :focus-visible in base.css.

   Inputs had no focus indicator at all in the source — a manager tabbing through a
   form could not tell which field he was in. */

export function TextField({ label, hint, id, style, ...rest }) {
  const h = React.createElement;
  /* Called on every render, passed id or not (the Rules of Hooks); the generated id is used only when none
     was passed. */
  const generated = React.useId();
  const fieldId = id || generated;
  return h("div", { style: { display: "grid", gap: "var(--space-3)", ...style } },
    label ? h("label", { htmlFor: fieldId, style: {
      fontSize: "var(--font-micro)", lineHeight: "var(--line-micro)",
      fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-label)",
      textTransform: "uppercase", color: "var(--text-muted)",
    } }, label) : null,
    h("input", Object.assign({ id: fieldId, style: field }, rest)),
    hint ? h("p", { style: {
      margin: 0, fontSize: "var(--font-caption)", lineHeight: "var(--line-caption)",
      color: "var(--text-faint)",
    } }, hint) : null);
}

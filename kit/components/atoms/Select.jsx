import React from "react";

/* A dropdown. Raised rather than sunken, unlike TextField: a combo box is a control
   you press, and a text box is a hole you type into.

   `inline` is the in-row form — smaller, borderless until hovered — for a dropdown
   that lives inside a table cell, as the tactics table's role pickers do. A full
   bordered control on every row of a twenty-row table is twenty boxes and no data.

   Two variants, closed: regular and inline. `inline` (a boolean) is the earlier way to say
   variant="inline", still read. A filter ("Format", "Period") is a regular Select, never plain text. */

export function Select({ label, options = [], variant, inline: inlineFlag, id, style, ...rest }) {
  const inline = variant === "inline" || (!variant && !!inlineFlag);
  const fieldId = id || React.useId();
  const [hover, setHover] = React.useState(false);

  const control = (
    <select
      id={fieldId}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        width: "100%", fontFamily: "var(--font-sans)",
        fontSize: inline ? "var(--table-font)" : "var(--font-body)",
        lineHeight: inline ? "var(--line-caption)" : "var(--line-body)",
        fontWeight: inline ? "var(--weight-medium)" : "var(--weight-regular)",
        padding: inline ? "3px 22px 3px 7px" : "var(--pad-control)",
        background: inline
          ? (hover ? "var(--surface-overlay)" : "var(--surface-raised)")
          : "var(--surface-raised)",
        color: "var(--text-primary)",
        border: `var(--border-width) solid ${inline ? (hover ? "var(--border-strong)" : "transparent") : "var(--border)"}`,
        borderRadius: inline ? "var(--radius-small)" : "var(--radius-medium)",
        appearance: "none",
        backgroundImage: "linear-gradient(45deg,transparent 50%,currentColor 50%),linear-gradient(135deg,currentColor 50%,transparent 50%)",
        backgroundPosition: `right ${inline ? 9 : 16}px top 55%, right ${inline ? 5 : 12}px top 55%`,
        backgroundSize: "4px 4px, 4px 4px",
        backgroundRepeat: "no-repeat",
        cursor: "pointer", transition: "var(--transition-control)",
        ...(inline ? null : style),
      }}
      {...rest}
    >
      {options.map((o) => {
        const value = typeof o === "string" ? o : o.value;
        const text = typeof o === "string" ? o : o.label;
        return <option key={value} value={value}>{text}</option>;
      })}
    </select>
  );

  if (inline) return <span style={{ display: "inline-block", minWidth: 0, ...style }}>{control}</span>;

  return (
    <div style={{ display: "grid", gap: "var(--space-3)", minWidth: 0 }}>
      {label ? (
        <label htmlFor={fieldId} style={{
          fontSize: "var(--font-micro)", lineHeight: "var(--line-micro)",
          fontWeight: "var(--weight-semibold)", letterSpacing: "var(--tracking-label)",
          textTransform: "uppercase", color: "var(--text-muted)",
        }}>{label}</label>
      ) : null}
      {control}
    </div>
  );
}
Select.variants = ["regular", "inline"];

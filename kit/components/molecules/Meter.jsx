import React from "react";

/* A meter: a proportion of something, drawn small enough to sit in a table cell.
   Tall enough that the two ends read rather than smearing, short enough that a column
   of twenty of them is still a column.

   Bands are semantic and reserved for meaning — a stamina meter running low is a
   warning, a pitch that is holding together is not "positive", it is neutral. */

export function Meter({ value = 0, band = "accent", label, figure, width, style, ...rest }) {
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const fills = {
    accent: "var(--accent)",
    positive: "var(--positive)",
    warning: "var(--warning)",
    negative: "var(--negative)",
  };
  return (
    <span style={{ display: "grid", gap: "var(--space-1)", minWidth: 0, width, ...style }} {...rest}>
      {label || figure ? (
        <span style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-2)" }}>
          <Text role="micro" tone="muted" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</Text>
          {figure != null ? <Text role="micro" tone="primary"><b>{figure}</b></Text> : null}
        </span>
      ) : null}
      <span
        role="img"
        aria-label={label ? `${label}: ${Math.round(value * 100)}%` : undefined}
        style={{
          display: "block", height: 5, borderRadius: "var(--radius-pill)",
          background: "var(--surface-sunken)", overflow: "hidden",
        }}
      >
        <span style={{
          display: "block", height: "100%",
          width: `${Math.max(0, Math.min(1, value)) * 100}%`,
          background: fills[band] || fills.accent,
          borderRadius: "var(--radius-pill)",
        }} />
      </span>
    </span>
  );
}

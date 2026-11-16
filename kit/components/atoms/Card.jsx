import React from "react";

/* The container for a block of content. Panel colour, 1px line, 10px corners, no shadow. `tone`
   swaps the border for a state colour (the border carries it, and a word inside should too). */
export function Card({ children, tone = "default", padded, style, ...rest }) {
  const border = tone === "negative" ? "var(--negative)" : tone === "warning" ? "var(--warning)" : undefined;
  return <div className="cm-card" style={Object.assign({}, padded ? { padding: "var(--pad-card)" } : null, border ? { borderColor: border } : null, style)} {...rest}>{children}</div>;
}

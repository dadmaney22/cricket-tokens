import React from "react";

/* AN ATTRIBUTE, AND HOW WELL IT IS KNOWN.

   Precision is a claim about knowledge, and this is the control that stops the
   interface making it where the game cannot back it. Every attribute in the source was
   printed as a bare integer, which told the manager that a number he is being
   deliberately misled about is exact to the point.

   ONE ENCODING THROUGHOUT: the bar is always filled from zero, and the certainty band
   straddles its end with a tick at each edge. An earlier version drew a hairline when
   uncertain and a filled bar when not — which meant LENGTH where a player was known
   and POSITION where he was not, two encodings for one quantity in a single column,
   which the eye cannot compare.

   The band runs BOTH WAYS because ScoutingModel's offset is centred on zero: he may be
   worse than he looks as easily as better. And the figure changes with it — an exact
   `17` when known, a range `10–16` when not, with an en dash. Never a decimal on an
   estimate: `ToString("F2")` on an opinion is exactly the false precision this exists
   to remove.

   `rowFill` shades the whole row in proportion to the value, which is how a column of
   twenty attributes reads as a shape before it reads as numbers. It is very low
   contrast on purpose — this is a bar drawn as a row, not a highlight. The name and the
   figure are the Text atom. */

export function AttributeBar({
  name, value, max = 20, low, high, highlight, rowFill, style, ...rest
}) {
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const known = low == null || high == null;
  const v = Math.max(0, Math.min(1, (value ?? 0) / max));
  const lo = known ? 0 : Math.max(0, Math.min(1, low / max));
  const hi = known ? 0 : Math.max(0, Math.min(1, high / max));

  return (
    <div
      style={{
        display: "grid", gridTemplateColumns: "1fr 96px 40px",
        alignItems: "center", gap: "var(--space-3)",
        padding: rowFill ? "2px var(--space-2)" : 0,
        borderRadius: rowFill ? 2 : 0,
        background: rowFill
          ? `linear-gradient(to right, var(--attr-row-fill) 0 ${v * 100}%, transparent ${v * 100}%)`
          : undefined,
        ...style,
      }}
      {...rest}
    >
      <Text role="caption" tone={highlight ? "accent" : "secondary"} style={{
        overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
      }}>{name}</Text>

      <span style={{
        position: "relative", height: "var(--bar-height)", borderRadius: 2,
        background: "var(--meter-track)", overflow: "hidden",
      }}>
        {!known ? (
          <span style={{
            position: "absolute", top: 0, bottom: 0,
            left: `${lo * 100}%`, width: `${(hi - lo) * 100}%`,
            background: "var(--certainty-band)",
            borderLeft: "1px solid var(--accent-border)",
            borderRight: "1px solid var(--accent-border)",
          }} />
        ) : null}
        <span className="cm-fillgrow" style={{
          position: "absolute", top: 0, bottom: 0, left: 0,
          width: `${v * 100}%`, background: "var(--accent)", borderRadius: 2,
        }} />
      </span>

      {known
        ? <Text role="caption" tone={highlight ? "accent" : "primary"} style={{ textAlign: "right" }}><b>{value}</b></Text>
        : <Text role="micro" tone="muted" style={{ textAlign: "right" }}><b>{`${low}\u2013${high}`}</b></Text>}
    </div>
  );
}

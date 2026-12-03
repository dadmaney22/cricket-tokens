import React from "react";

/* FITNESS — days until fit, as a proportion of the lay-off, from Injury.Sustained and
   Injury.DaysOut. The return date prints beside it, because "back on 6 June" is the
   fact a manager is selecting against; a bar alone answers "how bad" and not "when". */

export function FitnessBar({ daysOut, daysRemaining, detail, dueBack, style, ...rest }) {
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const fit = daysOut == null;
  const done = fit ? 1 : Math.max(0, Math.min(1, 1 - daysRemaining / daysOut));

  return (
    <div style={{ display: "grid", gap: "var(--space-2)", ...style }} {...rest}>
      <span style={{ display: "flex", justifyContent: "space-between", gap: "var(--space-3)" }}>
        <Text role="caption" tone="primary"><b>{fit ? "Fully fit" : detail}</b></Text>
        {!fit ? (
          <Text role="caption" tone="muted" style={{ whiteSpace: "nowrap" }}>
            back {dueBack}
          </Text>
        ) : null}
      </span>
      {!fit ? (
        <span
          role="img"
          aria-label={`${daysRemaining} days of a ${daysOut} day lay-off remaining`}
          style={{
            display: "block", height: "var(--bar-height)", borderRadius: 2,
            background: "var(--meter-track)", overflow: "hidden",
          }}
        >
          <span className="cm-fillgrow" style={{
            display: "block", height: "100%", width: `${done * 100}%`,
            background: "var(--negative)",
          }} />
        </span>
      ) : null}
    </div>
  );
}

import React from "react";

/* THE LIVE SCORE BAR. Persistent on every screen while a match is live, so a manager
   can leave match day, look at a profile, and still see the score.

   It COLLAPSES rather than disappearing. Rail 208 + header 56 + tab row + breadcrumb +
   a full score bar leaves under 560px of content at the 1280×720 floor, so below
   --layout-tall-height the bar drops to a single line carrying score, overs and
   standing and nothing else. The rail, the tabs and the breadcrumb never move — they
   are how the manager knows where he is; the score is the one thing he can read in
   less space without losing it.

   The score is the largest figure in the product and it is set in the display face.
   The side that is IN is named above it: a scoreboard names the side that is batting,
   and putting the fixture where the eye goes first for the score meant the one thing a
   glance should answer — who is batting — was the one thing missing. */

/* Every word and figure on it is the Text atom: the side a label, the score the display face (figure, or
   mini-title collapsed), the standing in the accent. */
export function ScoreBar({
  battingSide, score, overs, standing, fixture,
  partnership, runRate, lastTen, collapsed, style, ...rest
}) {
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  if (collapsed) {
    return (
      <div
        style={{
          display: "flex", alignItems: "center", gap: "var(--space-4)",
          minHeight: "var(--score-bar-height-collapsed)",
          padding: "0 var(--space-5)",
          background: "var(--surface-panel)",
          borderBottom: "var(--border-width) solid var(--accent-border)",
          boxShadow: "inset 2px 0 0 var(--accent)",
          ...style,
        }}
        {...rest}
      >
        <Text role="label">{battingSide}</Text>
        <Text role="mini-title">{score}</Text>
        <Text role="caption" tone="muted">{overs}</Text>
        <Text role="caption" tone="accent" style={{
          marginLeft: "auto", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap",
        }}><b>{standing}</b></Text>
      </div>
    );
  }

  const readouts = [
    { label: "PARTNERSHIP", value: partnership },
    { label: "RUN RATE", value: runRate },
    { label: "LAST 10 OVERS", value: lastTen },
  ].filter((r) => r.value != null);

  return (
    <div
      style={{
        display: "flex", alignItems: "center", gap: "var(--space-6)",
        minHeight: "var(--score-bar-height)", padding: "var(--space-3) var(--space-5)",
        background: "var(--surface-panel)",
        borderBottom: "var(--border-width) solid var(--accent-border)",
        boxShadow: "inset 3px 0 0 var(--accent)",
        ...style,
      }}
      {...rest}
    >
      <div style={{ minWidth: 0 }}>
        <Text role="label" as="div">{battingSide}</Text>
        <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-3)" }}>
          <Text role="figure">{score}</Text>
          <Text role="body" tone="muted">{overs}</Text>
        </div>
      </div>

      {standing ? (
        <Text role="caption" tone="accent" as="div" style={{ maxWidth: 220, textWrap: "pretty" }}><b>{standing}</b></Text>
      ) : null}

      {readouts.length ? (
        <div style={{ display: "grid", gap: "var(--space-1)" }}>
          {readouts.map((r) => (
            <div key={r.label} style={{ display: "flex", gap: "var(--space-3)", alignItems: "baseline" }}>
              <Text role="label" style={{ width: 104 }}>{r.label}</Text>
              <Text role="caption" tone="primary"><b>{r.value}</b></Text>
            </div>
          ))}
        </div>
      ) : null}

      {fixture ? (
        <Text role="micro" tone="muted" as="div" style={{ marginLeft: "auto", textAlign: "right", minWidth: 0 }}>{fixture}</Text>
      ) : null}
    </div>
  );
}

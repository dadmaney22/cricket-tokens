import React from "react";

/* TOUCH — how well he believes he is going, PER FORMAT, from ConfidenceLedger.

   Five steps and A WORD. The word is not a caption, it is the second channel: a man
   can be in tremendous touch over five days and all at sea in a twenty-over game, and
   "Out of touch" says so whether or not the colour reads.

   Held per format, so it is drawn beside the format's Tag rather than once per player.
   The arcs rise left to right, so the shape carries the level even in greyscale. */

const words = ["Out of touch", "Struggling", "Steady", "In good touch", "Flying"];

export function TouchArc({ level = 0, word, style, ...rest }) {
  const Text = window.CricketManagerDesignSystem_9ca33b.Text;
  const low = level <= 2;
  return (
    <span
      style={{
        display: "inline-flex", alignItems: "center", gap: "var(--space-3)",
        ...style,
      }}
      {...rest}
    >
      <span
        role="img"
        aria-label={`Touch: ${word || words[Math.max(0, level - 1)] || words[0]}`}
        style={{ display: "flex", gap: 2, alignItems: "flex-end", flex: "none" }}
      >
        {[6, 9, 12, 15, 18].map((h, i) => (
          <i key={i} style={{
            width: 6, height: h, borderRadius: 1,
            background: i < level
              ? (low ? "var(--warning)" : "var(--accent)")
              : "var(--meter-track)",
          }} />
        ))}
      </span>
      {word !== false ? (
        <Text role="micro" tone="secondary" style={{ whiteSpace: "nowrap" }}>{word || words[Math.max(0, level - 1)] || words[0]}</Text>
      ) : null}
    </span>
  );
}

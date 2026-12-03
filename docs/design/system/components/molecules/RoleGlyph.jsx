import React from "react";

/* THREE PRIMITIVES COMPOSE ELEVEN ROLES. PlayerArchetype defines eleven; eleven
   unrelated icons is a vocabulary nobody learns, and three marks that combine is a
   vocabulary you read once and then know.

     bat     — a willow silhouette, when the player bats meaningfully
     ball    — a circle with a seam, when CanBowl
     gloves  — a keeper's gauntlet, when CanKeep

   Two modifiers, both reading a real property:
     seam angle — upright for IsPace, raked for IsSpin, and wrist spin rakes the other
                  way from finger spin
     ball fill  — solid for IsFrontline, dashed for a man who can turn his arm over

   A GLYPH IS A PERMANENT FACT and is never coloured: colour on a fact that never moves
   spends the attention budget on something that does not change. Anything transient is
   a Tag with a shaped mark instead.

   Handedness is a corner mark, and L ONLY. Right-handers are roughly 72% of the
   generated world, so marking the common case is noise; the exception is the fact a
   manager is actually looking for.

   Paths copied from the project's own definitions — see assets/glyphs.svg. The ball's
   seam is stroked in the panel colour and clipped to the disc, because it has to
   contrast with the ball rather than with a row that may be hovered or selected. */

function Mark({ kind, size }) {
  const h = size * 1.2;
  const seam = { pace: 0, finger: 38, wrist: -38 }[kind === "ball" ? "pace" : kind] ?? 0;
  return (
    <svg width={size} height={h} viewBox="0 0 20 24" aria-hidden="true" style={{ display: "block" }}>
      {kind === "bat" ? (
        <g><path d="M9 3.2h2v6.3H9z" fill="currentColor" opacity=".75" /><rect x="6.6" y="9" width="6.8" height="11.6" rx="1.9" fill="currentColor" /></g>
      ) : null}
      {kind === "pace" || kind === "finger" || kind === "wrist" ? (
        <g>
          <circle cx="10" cy="12" r="7.1" fill="currentColor" />
          <ellipse cx="10" cy="12" rx="2.5" ry="7.1" fill="none" stroke="var(--surface-panel)" strokeWidth="1.3" transform={`rotate(${seam} 10 12)`} />
        </g>
      ) : null}
      {kind === "part" ? (
        <circle cx="10" cy="12" r="6.4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.2 1.8" />
      ) : null}
      {kind === "gloves" ? (
        <path d="M4.4 20.4v-7.2a2 2 0 0 1 2-2h1V7.9a1.6 1.6 0 0 1 3.2 0v3.3h.9a2 2 0 0 1 2 2v7.2z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      ) : null}
    </svg>
  );
}

/* The eleven archetypes, resolved to marks. `Anyone with CanBowl && !IsFrontline`
   takes their batting glyph plus a dashed ball — and MOST BATTERS DRAW TWO MARKS,
   because PlayerGenerator gives most of them enough bowling to carry one. That is the
   glyph working, not a bug, and it is what makes the dashed ball earn its place. */
const archetypes = {
  Opener: ["bat"],
  TopOrderBatter: ["bat"],
  MiddleOrderBatter: ["bat"],
  WicketKeeperBatter: ["bat", "gloves"],
  PaceAllRounder: ["bat", "pace"],
  SpinAllRounder: ["bat", "finger"],
  FastBowler: ["pace"],
  FastMediumBowler: ["pace"],
  OffSpinner: ["finger"],
  LeftArmOrthodox: ["finger"],
  LegSpinner: ["wrist"],
};

export function RoleGlyph({
  archetype = "Opener", marks, partTime, leftHanded, order,
  size = 16, title, style, ...rest
}) {
  const set = marks || archetypes[archetype] || ["bat"];
  const all = partTime && !set.some((m) => ["pace", "finger", "wrist"].includes(m))
    ? [...set, "part"] : set;

  return (
    <span
      title={title || archetype}
      style={{
        display: "inline-flex", alignItems: "center", gap: 3,
        color: "var(--text-secondary)", verticalAlign: "middle",
        ...style,
      }}
      {...rest}
    >
      {/* Batting position is RECORD, not opinion, so where it is known it prints. */}
      {order != null ? (
        <span style={{
          fontSize: "var(--font-micro)", fontWeight: "var(--weight-semibold)",
          color: "var(--text-muted)", fontVariantNumeric: "tabular-nums",
          marginRight: 1,
        }}>{order}</span>
      ) : null}
      {all.map((m, i) => <Mark key={i} kind={m} size={size} />)}
      {leftHanded ? (
        <span style={{
          fontSize: 9, fontWeight: "var(--weight-bold)", lineHeight: 1.3,
          padding: "0 2px", borderRadius: 2, letterSpacing: ".02em",
          background: "var(--text-muted)", color: "var(--surface-canvas)",
        }}>L</span>
      ) : null}
    </span>
  );
}

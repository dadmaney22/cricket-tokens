import React from "react";

/* WHICH WAY THE BALL WENT — a circle with one line out of it, on a feed line.

   Smaller than a row glyph on purpose: it repeats on every delivery, and at row size a
   Test innings becomes a column of dials with the commentary squeezed beside it.

   `angle` is degrees clockwise from straight down the ground (0 = straight, 90 = point
   side for a right-hander). It comes from BallEvent's real spatial data — a wagon wheel
   here is the engine's own coordinates, not a plausible-looking scatter.

   Coloured by ball-in-over only while a single over is shown, so the dial and the
   pitch-map dot match. Across a full innings six colours would repeat against nothing,
   so it falls back to marking the balls that mattered. */

const balls = ["var(--ball-1)", "var(--ball-2)", "var(--ball-3)", "var(--ball-4)", "var(--ball-5)", "var(--ball-6)"];

export function ShotDial({ angle = 0, ballInOver, colourByBall, wicket, size, style, ...rest }) {
  const s = size || 18;
  const colour = wicket ? "var(--negative)"
    : colourByBall && ballInOver ? balls[(ballInOver - 1) % 6]
    : "var(--text-muted)";
  const rad = ((angle - 90) * Math.PI) / 180;

  return (
    <svg
      width={s} height={s} viewBox="0 0 20 20" aria-hidden="true"
      style={{ display: "block", flex: "none", ...style }}
      {...rest}
    >
      <circle cx="10" cy="10" r="8" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
      <line
        x1="10" y1="10"
        x2={10 + Math.cos(rad) * 8} y2={10 + Math.sin(rad) * 8}
        stroke={colour} strokeWidth="2" strokeLinecap="round"
      />
      <circle cx="10" cy="10" r="1.6" fill={colour} />
    </svg>
  );
}

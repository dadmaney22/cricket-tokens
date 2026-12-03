export interface SegmentGaugeProps {
  label?: string;
  /** Filled cells, 0 to max. */
  value?: number;
  max?: number;
  /** ok mint, info blue, warn orange, neg red; mute grey, a value that follows the team rather than his own. */
  tone?: "ok" | "info" | "warn" | "neg" | "mute";
  /** The word after the cells: Tiring, Grooved, Fresh. Always give one. */
  word?: string;
  /** "cells" (the default) or "dots": round cells with a wider gap, the same fill and tone inks. */
  shape?: "cells" | "dots";
  style?: React.CSSProperties;
  /** The live cards' form: the label in the micro style, the word in text colour. */
  micro?: boolean;
  /** A table cell's form: 6x10 cells, the word as a caption, no visible label (it stays the accessible name). */
  small?: boolean;
}
/** A five-cell state meter with a word: stamina, rhythm, settled, confidence. */
export declare function SegmentGauge(props: SegmentGaugeProps): JSX.Element;

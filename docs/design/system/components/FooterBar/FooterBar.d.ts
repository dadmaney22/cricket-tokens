export interface FooterBarProps {
  state?: string;
  /** `pending`: a decision still open, with its date; the clock, never a tick (P5-07). */
  tone?: "positive" | "warning" | "negative" | "neutral" | "pending";
  note?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The bar under a table: a state with a glyph on the left, the actions on the right. */
export declare function FooterBar(props: FooterBarProps): JSX.Element;

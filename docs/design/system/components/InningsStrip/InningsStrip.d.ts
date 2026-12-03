export interface InningsStripProps {
  /** Summary, then one per innings with the side's code and score, then Players and Ratings. */
  items: Array<{ value: string; label: string; code?: string; score?: string }>;
  /** "tabs" (post-match) or "chips" (the live scorecard). */
  variant?: "tabs" | "chips";
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  style?: React.CSSProperties;
}
/** Tabs to pick the whole match or one innings. */
export declare function InningsStrip(props: InningsStripProps): JSX.Element;

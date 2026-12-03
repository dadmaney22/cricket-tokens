export interface PlayerPreviewProps {
  initials: string;
  name: string;
  /** "RHB · ROS · 35". */
  sub?: string;
  /** A StarRating, for the scouted level. */
  stars?: React.ReactNode;
  /** Record figures: Tests, Runs, Avg, 100s. */
  figures?: Array<{ label: string; value: string | number }>;
  /** [label, value] lines: This series, Last 5. */
  facts?: Array<[string, React.ReactNode]>;
  /** Opinion as ranges, tone 1–4 as the grade colour; `key` for the role's key attributes. */
  report?: Array<{ label: string; value: string; tone?: 1 | 2 | 3 | 4; key?: boolean }>;
  notes?: Array<{ tone: "ok" | "warn"; text: string }>;
  /** Where the opinion came from: "Analyst report · Fri 30 Oct · knowledge: good". */
  source?: string;
  actions?: React.ReactNode;
  /** Escape (from inside the card, or the screen passing the same function from the control that opened it) dismisses it. The card takes no focus when it opens. */
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** A player on hover: record, form and the analyst's opinion as ranges. */
export declare function PlayerPreview(props: PlayerPreviewProps): JSX.Element;

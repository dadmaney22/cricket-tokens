export interface EmptyStateProps {
  /** What is true now: "No individual instructions". */
  title: string;
  /** One line on what happens because of it. */
  children?: React.ReactNode;
  /** The one action that changes it, usually a quiet Button. */
  action?: React.ReactNode;
  /** block (default): the dashed box. line: one line on the panel surface, the title, the action, then the sentence (review item 29). */
  variant?: "block" | "line";
  style?: React.CSSProperties;
}
/** An empty place: what happens now, and the action that changes it. */
export declare function EmptyState(props: EmptyStateProps): JSX.Element;

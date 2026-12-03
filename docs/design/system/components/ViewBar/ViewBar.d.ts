export interface ViewBarProps {
  /** "Overview", "Combined", "Batting", "Bowling". */
  views: string[];
  value?: string;
  onChange?: (view: string) => void;
  /** The table's controls on the right: Columns, the format and period filters. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The views of a player table, with its controls on the right. */
export declare function ViewBar(props: ViewBarProps): JSX.Element;

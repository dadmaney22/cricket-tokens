export interface TouchArcProps {
  /** 0 to 5, from ConfidenceLedger. */
  level?: number;
  /** The second channel. `false` hides it for a table cell. */
  word?: string | false;
  style?: React.CSSProperties;
}
/** How well he believes he is going, per format. Fill AND a word. */
export declare function TouchArc(props: TouchArcProps): JSX.Element;

export interface ConditionsRowProps {
  /** The short reading: "Sunny, swing a little". */
  summary: string;
  /** An Icon for the sky, beside the word. Optional. */
  icon?: React.ReactNode;
  open?: boolean;
  onToggle?: () => void;
  /** The full reading as [label, value] pairs, each a word: Ball, Sky, Swing, Seam, Turn, Bounce. */
  details?: Array<[string, string]>;
  /** Beside the popover's title: "Day 2, afternoon". */
  session?: string;
  /** A line under the reading on what has moved: "Swing has picked up since lunch." */
  note?: string;
  style?: React.CSSProperties;
}
/** The day's conditions in one line that opens the full reading as a Popover floating over the screen. */
export declare function ConditionsRow(props: ConditionsRowProps): JSX.Element;

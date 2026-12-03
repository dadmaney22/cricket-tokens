export interface DividerProps {
  /** rule: the faint line between rows. section: the stronger line between sections. marker: a rule that says where something falls in a list, with its label ("You last looked here"). */
  variant?: "rule" | "section" | "marker";
  /** marker only: the words at the start of the line, and the separator's name. */
  label?: string;
  /** The earlier way to say variant="section". */
  strong?: boolean;
  style?: React.CSSProperties;
}
/** A horizontal rule: faint between rows, stronger between sections. */
export declare function Divider(props: DividerProps): JSX.Element;

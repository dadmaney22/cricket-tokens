export interface RuleCheckProps {
  count?: string;
  requirement?: string;
  met?: boolean;
  /** An OBJECTIVE the board asked for, not a RULE the game will refuse. Failing it is allowed, so it is a warning and never an error. */
  objective?: boolean;
  style?: React.CSSProperties;
}
/**
 * A rule the selection has to satisfy: the count, the requirement, and whether it is met.
 * @startingPoint section="Molecules" subtitle="Selection rules and board objectives" viewport="700x260"
 */
export declare function RuleCheck(props: RuleCheckProps): JSX.Element;

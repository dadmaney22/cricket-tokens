export interface ContinueButtonProps {
  label?: string;
  /** A second line: what is waiting. */
  sub?: string;
  /** Warm orange, for when a decision is waiting. */
  alert?: boolean;
  /** A count in a filled circle. */
  count?: number;
  disabled?: boolean;
  onClick?: () => void;
  /** The season advancing: { done, total }, the work's own count (or true with no count yet). The seam turns in the arrow's place and a bar along the foot fills with the real progress. */
  working?: boolean | { done: number; total: number };
  style?: React.CSSProperties;
}
/**
 * The one action that moves the season on. Mint; warm orange with a count when a decision waits.
 * @startingPoint section="Molecules" subtitle="Continue, at rest and alerting" viewport="700x120"
 */
export declare function ContinueButton(props: ContinueButtonProps): JSX.Element;

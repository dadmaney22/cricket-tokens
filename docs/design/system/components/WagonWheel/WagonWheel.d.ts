export interface WagonWheelProps {
  /** a: degrees from straight down the ground (clockwise). runs: 1, 2, 4 or 6. d: 0 to 1 depth for short shots. */
  shots?: Array<{ a: number; runs: number; d?: number }>;
  /** Named fielders: [x, y, label], x and y 0 to 1 across the ground. A fourth member, true, puts the name below the dot. */
  field?: Array<[number, number, string] | [number, number, string, boolean]>;
  /** Place each name where it clears the names and dots already drawn (above, below, right, left). Off by default. */
  spread?: boolean;
  /** The drawing's own coordinate space and its largest width: a number, not a CSS length. The svg is 100% of its container up to it. */
  width?: number;
  /** The drawing's own coordinate space: a number, not a CSS length. */
  height?: number;
  /** The moment card's drawing, 300 by 260 (board CardMilestone), for a screen, which may not pass numbers. */
  card?: boolean;
  style?: React.CSSProperties;
}
/** Where a batter scores: a line from the pitch to each scoring shot. Mint lines are boundaries. */
export declare function WagonWheel(props: WagonWheelProps): JSX.Element;

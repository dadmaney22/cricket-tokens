export interface RadarProps {
  /** A FIXED axis set, or the shapes are not comparable. Never mental attributes — those are hidden by design. */
  axes?: string[];
  players?: Array<{ name: string; values: number[] }>;
  max?: number;
  size?: number;
  style?: React.CSSProperties;
}
/**
 * Comparison: two players, shape first and figures second.
 * @startingPoint section="Organisms" subtitle="Two players compared across six axes" viewport="420x460"
 */
export declare function Radar(props: RadarProps): JSX.Element;

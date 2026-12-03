export interface FallOfWicketsProps {
  /** The innings' runs: the runs line's length. */
  total: number;
  /** What the line's end says: "289/4". */
  totalLabel?: string;
  /** The wickets in the order they fell: "1-51", its runs on the line, who, how, the over ("14.3"). */
  falls: Array<{ score: string; runs: number; batter: string; howOut: string; over: string }>;
  /** Runs between the line's ticks; 50 by default. */
  step?: number;
  style?: React.CSSProperties;
}
/** The fall of wickets: a labelled runs line with each wicket where it fell, then a row per wicket. */
export declare function FallOfWickets(props: FallOfWicketsProps): JSX.Element;

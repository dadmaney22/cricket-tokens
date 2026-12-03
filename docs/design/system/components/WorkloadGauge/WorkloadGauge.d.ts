export interface WorkloadGaugeProps {
  overs?: number;
  /** The part of `overs` bowled in nets (P3-01): the fill splits, the nets hatched; the caption prints "72 match, 12 nets". */
  nets?: number;
  /** InjuryModel.HeavyWorkloadOvers itself, not a display constant. */
  safe?: number;
  ceiling?: number;
  /** false drops it where a column head already names the window. */
  windowLabel?: string | false;
  style?: React.CSSProperties;
}
/** Rolling 30-day overs against the safe band, match and nets apart when given. RECORD, so the figure prints; past the line it says so. */
export declare function WorkloadGauge(props: WorkloadGaugeProps): JSX.Element;

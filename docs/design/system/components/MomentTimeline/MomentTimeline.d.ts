export interface MomentTimelineProps {
  /** One column per day or session, in order. */
  columns: Array<{ label: string; events: Array<{ icon?: string; text: React.ReactNode }> }>;
  style?: React.CSSProperties;
}
/** A match's key moments across its days. */
export declare function MomentTimeline(props: MomentTimelineProps): JSX.Element;

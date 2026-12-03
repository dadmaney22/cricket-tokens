export interface MoraleDialProps {
  /** Morale out of 100, divided by 100: 0 low, 1 high. */
  value?: number;
  /** One of five, fixed: Buoyant, Content, Settled, Unsettled, Unhappy. Always give one. */
  word?: string;
  label?: string;
  style?: React.CSSProperties;
}
/** Morale as a needle on a half dial, with its word. */
export declare function MoraleDial(props: MoraleDialProps): JSX.Element;

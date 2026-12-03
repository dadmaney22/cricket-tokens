export interface BattingLadderProps {
  /** The best slot, 1 to count. Solid mint. */
  best?: number;
  /** Slots he is comfortable in. A mint tint. */
  comfortable?: number[];
  count?: number;
  style?: React.CSSProperties;
}
/** Where he bats, as the 11 slots of the order. Best slot solid mint, comfortable slots tinted. */
export declare function BattingLadder(props: BattingLadderProps): JSX.Element;

export interface AimGridProps {
  /** [column, row], as AimPitch's `selected`: column 0 wide outside off, 1 outside off, 2 fourth stump, 3 stumps, 4 leg side; row 0 full toss, 1 yorker, 2 full, 3 good length, 4 back of a length, 5 short. */
  cell?: [number, number];
  /** The card size rather than the table-cell size. */
  big?: boolean;
  /** Greyed: the plan follows the team. */
  dim?: boolean;
  /** The accessible name; defaults to the cell in words. */
  label?: string;
  style?: React.CSSProperties;
}
/** Where a plan aims, at table size: AimPitch's five lines by six lengths. */
export declare function AimGrid(props: AimGridProps): JSX.Element;

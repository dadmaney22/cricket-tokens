export interface PlanSourceProps {
  /** own: set for this man. team: follows the team plan. captain: the captain's call. */
  from?: "own" | "team" | "captain";
  /** The word to show instead of Custom / Team plan / Captain. */
  word?: string;
  /** The value: "Fourth stump, good length", or an AimGrid. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A setting and where it came from; grey when it follows the team. */
export declare function PlanSource(props: PlanSourceProps): JSX.Element;

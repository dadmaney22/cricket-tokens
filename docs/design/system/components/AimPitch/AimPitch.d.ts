export interface AimPitchProps {
  /** [line, length], in the batter's terms: line 0 wide outside off, 1 outside off, 2 fourth stump, 3 stumps, 4 leg side; length 0 full toss, 1 yorker, 2 full, 3 good length, 4 back of a length, 5 short. null: none chosen, the bowler's own choice. */
  selected?: [number, number] | null;
  side?: "over" | "round";
  hand?: "RHB" | "LHB";
  onSelect?: (cell: [number, number]) => void;
  onSide?: (side: "over" | "round") => void;
  style?: React.CSSProperties;
}
/** Where to bowl at a batter: the game's five lines by its six lengths on the pitch, plus over or round the wicket. */
export declare function AimPitch(props: AimPitchProps): JSX.Element;

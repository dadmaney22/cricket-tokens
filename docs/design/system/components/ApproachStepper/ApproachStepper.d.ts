export interface ApproachStepperProps {
  /** 1 to max. */
  value?: number;
  min?: number;
  max?: number;
  /** One word per step. Default: Contain, Dry up, Balanced, Attack, All out. */
  words?: string[];
  label?: string;
  onChange?: (value: number) => void;
  style?: React.CSSProperties;
}
/** How hard a batter is told to play, 1 to 5, as a column of cells with plus and minus. */
export declare function ApproachStepper(props: ApproachStepperProps): JSX.Element;

export interface ApproachSliderProps {
  /** 1 Block, 2 Rotate, 3 Attack, 4 Go hard. */
  value: 1 | 2 | 3 | 4;
  /** The batter follows the team: the value is the team's, drawn grey. */
  team?: boolean;
  onChange?: (value: number) => void;
  /** Puts a batter with his own value back on the team's. */
  onReset?: () => void;
  /** The accessible name: "Shan Masood against spin". */
  label?: string;
  style?: React.CSSProperties;
}
/** A four-step approach slider for a table cell, with a grey "follows the team" state. */
export declare function ApproachSlider(props: ApproachSliderProps): JSX.Element;

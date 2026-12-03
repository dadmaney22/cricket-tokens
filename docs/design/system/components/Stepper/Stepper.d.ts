export interface StepperProps {
  value: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** "ov". */
  unit?: string;
  /** The accessible name: "Length of the spell". */
  label?: string;
  style?: React.CSSProperties;
}
/** A small whole number set with − and +, keyboard included. */
export declare function Stepper(props: StepperProps): JSX.Element;

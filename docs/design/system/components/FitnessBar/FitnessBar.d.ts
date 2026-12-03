export interface FitnessBarProps {
  /** Omit for a fit player. */
  daysOut?: number;
  daysRemaining?: number;
  detail?: string;
  dueBack?: string;
  style?: React.CSSProperties;
}
/** Days until fit, as a proportion of the lay-off, with the return date beside it. */
export declare function FitnessBar(props: FitnessBarProps): JSX.Element;

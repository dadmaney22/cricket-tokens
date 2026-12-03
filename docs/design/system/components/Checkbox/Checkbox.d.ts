export interface CheckboxProps {
  label?: string;
  detail?: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
/** One independent yes/no in a list. A mint box with a tick when checked. */
export declare function Checkbox(props: CheckboxProps): JSX.Element;

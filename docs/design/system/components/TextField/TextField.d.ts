export interface TextFieldProps {
  label?: string;
  hint?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
/** A text input. Sunken, with an accent border tint on focus and the gold ring for keyboard focus. */
export declare function TextField(props: TextFieldProps): JSX.Element;

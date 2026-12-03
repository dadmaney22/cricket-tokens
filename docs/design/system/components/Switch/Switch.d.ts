export interface SwitchProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  /** Push the switch to the far edge of a row. */
  block?: boolean;
  /** small is the quiet switch for a view preference. */
  size?: "regular" | "small";
  /** The earlier way to say size="small". */
  small?: boolean;
  onChange?: (e: any) => void;
  style?: React.CSSProperties;
}
/** An on/off setting that takes effect at once. */
export declare function Switch(props: SwitchProps): JSX.Element;

export interface PictureChoiceProps {
  options: Array<{ value: string; label: string; sub?: string; picture?: React.ReactNode }>;
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  style?: React.CSSProperties;
}
/** Choose one option by its picture. */
export declare function PictureChoice(props: PictureChoiceProps): JSX.Element;

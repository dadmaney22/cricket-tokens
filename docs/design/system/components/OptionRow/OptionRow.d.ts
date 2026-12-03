export interface OptionRowProps {
  /** The choice: usually a PlayerName. */
  title: React.ReactNode;
  /** "Fresh · 3 overs since his last spell". */
  sub?: React.ReactNode;
  /** A figure: "2-0-9-0". */
  figure?: React.ReactNode;
  /** A word or a StatusLine on the right: "At his limit". */
  aside?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** One option of a radio group (an NOC's answers): role="radio", aria-checked, a radio mark before the title, `sub` its description. The group and its one tab stop are the screen's. */
  radio?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** A choice with a line of evidence beside it. */
export declare function OptionRow(props: OptionRowProps): JSX.Element;

export interface SpellFiguresProps {
  /** "This spell", "Current spell", "Today". */
  label?: string;
  overs: number | string;
  maidens: number;
  runs: number;
  wickets: number;
  /** Two decimals, as a string. Omit to leave the economy off. */
  economy?: string;
  style?: React.CSSProperties;
}
/** A bowler's figures as one line: O–M–R–W, then the economy. */
export declare function SpellFigures(props: SpellFiguresProps): JSX.Element;

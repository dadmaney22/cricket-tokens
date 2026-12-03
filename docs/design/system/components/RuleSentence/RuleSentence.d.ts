export interface RuleSentenceProps {
  /** Words and inline Selects, in reading order. */
  children: React.ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  style?: React.CSSProperties;
}
/** A rule as a sentence with its choices inside it. */
export declare function RuleSentence(props: RuleSentenceProps): JSX.Element;

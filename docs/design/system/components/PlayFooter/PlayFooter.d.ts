export interface PlayFooterProps {
  /** "End of over 14. Play stopped." */
  state: string;
  /** "Over 15 · Salman Agha from the second end". */
  next?: string;
  /** The match is over: the footer is the way to the summary. */
  done?: boolean;
  step?: "Ball" | "Over";
  onStep?: (step: string) => void;
  onSkip?: () => void;
  /** "Play on", "Bowl the over", "Continue to the match summary". */
  primary?: string;
  onPrimary?: () => void;
  style?: React.CSSProperties;
}
/** The state of play and its controls, across the foot of a live screen. */
export declare function PlayFooter(props: PlayFooterProps): JSX.Element;

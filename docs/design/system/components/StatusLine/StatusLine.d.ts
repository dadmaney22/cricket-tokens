export interface StatusLineProps {
  /** info: a wait the game is holding for (rain, bad light), in the info blue. */
  tone?: "ok" | "warn" | "neg" | "muted" | "info";
  /** An Icon name to use instead of the tone's own mark. */
  icon?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A state as a mark and a word in its colour, with no box. */
export declare function StatusLine(props: StatusLineProps): JSX.Element;

export interface DotProps {
  /** on-strike: before the batter facing. unread: before a message not yet opened. */
  kind?: "on-strike" | "non-striker" | "unread";
  /** An unread dot once read: keeps its place, draws nothing. */
  read?: boolean;
  /** An accessible name, when the row does not say it in words. */
  label?: string;
  style?: React.CSSProperties;
}
/** A small accent dot that marks one thing in a list: the batter on strike, an unread message. */
export declare function Dot(props: DotProps): JSX.Element;

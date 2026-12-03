export interface MetaLineProps {
  /** The items, in reading order: strings or parts. An empty or missing item is dropped. */
  items: Array<React.ReactNode>;
  className?: string;
  style?: React.CSSProperties;
}
/** A metadata line: its items divided by thin vertical rules, never a dot. */
export declare function MetaLine(props: MetaLineProps): JSX.Element;

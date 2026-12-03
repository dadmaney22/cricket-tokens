export interface PerformerListProps {
  /** [name, figure]: ["Shan Masood", "94 (171)"], ["Brydon Carse", "18-3-58-4"]. */
  items: Array<[string, string]>;
  style?: React.CSSProperties;
}
/** The best of an innings as name and figure. */
export declare function PerformerList(props: PerformerListProps): JSX.Element;

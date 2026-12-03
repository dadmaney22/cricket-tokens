export interface FactRowProps {
  facts: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  style?: React.CSSProperties;
}
/** The row of facts under a player's name, divided by hairlines. */
export declare function FactRow(props: FactRowProps): JSX.Element;

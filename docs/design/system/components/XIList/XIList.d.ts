export interface XIListProps {
  code?: string;
  name: string;
  /** In batting order; `tag` "c", "wk" or "12th". */
  players: Array<{ name: string; tag?: "c" | "wk" | "c, wk" | "12th" }>;
  style?: React.CSSProperties;
}
/** A side's eleven in batting order, with c, wk and the 12th man. */
export declare function XIList(props: XIListProps): JSX.Element;

export interface ColumnsProps {
  /** 2, 3 or 4. */
  count?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Equal columns for a summary. */
export declare function Columns(props: ColumnsProps): JSX.Element;

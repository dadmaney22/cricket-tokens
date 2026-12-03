export interface TableToolbarProps {
  children?: React.ReactNode;
  count?: number;
  countLabel?: string;
  onFilter?: () => void;
  filters?: number;
  style?: React.CSSProperties;
}
/** The strip above a table: which view of it you are looking at, and what has been filtered out. A dense table with no visible scope is a table you cannot trust. */
export declare function TableToolbar(props: TableToolbarProps): JSX.Element;

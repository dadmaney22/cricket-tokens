export interface HeatGridProps {
  columns: React.ReactNode[];
  /** Each cell: its printed value, a level 0–3, and a flag (a reason, drawn as a red ring). */
  rows: Array<{ label: React.ReactNode; cells: Array<{ value: React.ReactNode; level?: 0 | 1 | 2 | 3; flag?: string }> }>;
  style?: React.CSSProperties;
}
/** A small table shaded by level, every figure printed. */
export declare function HeatGrid(props: HeatGridProps): JSX.Element;

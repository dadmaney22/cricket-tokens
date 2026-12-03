export interface PlanLayersProps {
  /** The layers, in order of precedence, lowest first: Team plan, Bowler's plan, Batter-specific. */
  layers?: Array<{ key: string; label: React.ReactNode }>;
  /**
   * One row per setting. Each layer's cell: `win` decides the setting (the accent rule under it), `lost` is
   * set but overridden (muted, struck through), `none` is unset (a dash). `editor` is what the editing
   * layer's cell holds. `result` is what he bowls.
   */
  rows?: Array<{
    key: string;
    label: React.ReactNode;
    cells?: Record<string, { value?: React.ReactNode; state?: "win" | "lost" | "none"; editor?: React.ReactNode }>;
    result: React.ReactNode;
  }>;
  /** The layer being edited: its cells are raised between accent edges and hold boxed Selects; its head stays muted. */
  editing?: string;
  /** The result column's head. */
  resultLabel?: React.ReactNode;
  /** The table's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/** The layers a plan is made of, one column each, and the result column: where each setting comes from. */
export declare function PlanLayers(props: PlanLayersProps): JSX.Element;

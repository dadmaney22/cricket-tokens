export interface ChartPanelProps {
  /** "Run rate", "Manhattan", "Fall of wickets", "Partnerships", "Bowling spells", "Pitch map", "Matchups", "Dismissals". */
  charts: string[];
  value?: string;
  onChange?: (chart: string) => void;
  /**
   * The chart itself, drawn with the panel's marks: `ln` a side's line, `area` the shading under a lone line
   * (board 19's Runs and wickets), `wkt` a wicket, `ax` the axis, `tk` its figures.
   */
  children?: React.ReactNode;
  /** Its figures, usually a DataTable. */
  figures?: React.ReactNode;
  /** The list's label and accessible name; "Charts". */
  label?: string;
  style?: React.CSSProperties;
}
/** The chart list, the chosen chart, and its figures as a table. */
export declare function ChartPanel(props: ChartPanelProps): JSX.Element;

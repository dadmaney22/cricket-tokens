export interface DataTableColumn {
  key: string;
  label?: string;
  align?: "left" | "center" | "right";
  width?: number | string;
  /** Right-aligns and takes tabular figures. */
  numeric?: boolean;
  sortable?: boolean;
  wrap?: boolean;
  /** A quiet caption column that clips, in the secondary ink: the scorecard's "how out". */
  note?: boolean;
  /** The primary ink at the table size in 600, as a scorebook sets its names (board TableB). */
  strong?: boolean;
  /** Read by a screen reader in place of an empty `label`: the scorecard's dismissal column has no visible head, and is read "How out". */
  srLabel?: string;
  render?: (row: any, index: number) => React.ReactNode;
}
export interface DataTableGroup {
  /** The group's label, over its columns: "This match". None: a gap, with no label and no rule. */
  label?: string;
  /** How many columns it spans, in column order. */
  span: number;
}
export interface DataTableProps {
  columns?: DataTableColumn[];
  /** Labels over runs of columns, one figure still one column; each labelled group after the first column starts with a rule. */
  groups?: DataTableGroup[];
  rows?: any[];
  selected?: string | number | Array<string | number>;
  /** The keyboard-focused row. Draws the WARM GOLD ring, deliberately not the accent, because focused and selected regularly occur together. */
  focused?: string | number;
  onSelect?: (id: string | number, row: any) => void;
  sort?: { key: string; dir: "asc" | "desc" };
  onSort?: (key: string) => void;
  /** Off by default: the boards never stripe a table. */
  zebra?: boolean;
  /** The boards' 5px rows, for a table that must fit a whole side at 720. */
  dense?: boolean;
  maxHeight?: number | string;
  /** Holds the first N columns in place while the table scrolls sideways (a wide scorecard). Give them numeric widths. */
  stickyColumns?: number;
  /** Runs the first and last cells to the card's edge, for a table that is the card's body. */
  edge?: boolean;
  /** The raised strip under a scorecard, over a strong rule: items on the left divided by strong rules ("Overs 4.0 | Run rate 8.75"), an item's `note` after its value ("(Alderton, 0.2)"), and the item marked `total` on the right in the display face at the title size ("Total 35/1"). */
  /** `parts` in place of `value`: a run of figures each with its plain note, the fall of wickets ("1-0 (Alderton, 0.2)"). */
  totals?: Array<{ label: React.ReactNode; value?: React.ReactNode; note?: React.ReactNode; parts?: Array<{ value: React.ReactNode; note?: React.ReactNode }>; total?: boolean }>;
  /** The line under a table: "Yet to bat: D Quenby, B Jeavons". */
  caption?: React.ReactNode;
  /** What the first head cell says in place of the first column's label: the scorecard's "Batting" and "Bowling". */
  title?: React.ReactNode;
  /** A mark before the title: the side's Roundel (`roundel`, its code). */
  mark?: { roundel?: string };
  /** Makes an ordered list of the table: a # column (the grip, a pointer's drag handle, and the place) and a Move column (Move up, Move down). Alt+Up and Alt+Down move the focused row; each move is announced ("Zain Abbas, now 1st of 8"). Dividers and collapsed lines take no place. */
  reorder?: {
    /** Places counted from 0 among the rows that have one. The screen owns the order and passes the rows back in it. */
    onMove?: (from: number, to: number) => void;
    /** The row's name in the buttons' names and the announcement; defaults to row.name. */
    name?: (row: any) => string;
  };
  style?: React.CSSProperties;
}
/**
 * The workhorse, drawn as a scorebook: a raised head band in the display face over a strong rule, ruled rows, no stripes, every figure one weight. Sticky header, sortable columns. AT MOST THREE COLUMNS PER TABLE SHOULD CARRY A VISUAL ENCODING.
 * @startingPoint section="Organisms" subtitle="Dense sortable table with encodings" viewport="900x320"
 */
export declare function DataTable(props: DataTableProps): JSX.Element;

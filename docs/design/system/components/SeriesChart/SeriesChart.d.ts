export interface SeriesChartProps {
  /** What is drawn: lines (the worm, run rate), bars (Manhattan, run rate per over), horizontalBars (partnerships, dismissals) or spans (bowling spells). Any other value draws nothing. */
  shape: "Lines" | "Bars" | "HorizontalBars" | "Spans" | "None";
  /**
   * A line, a set of bars, or (for horizontalBars) one bar of parts laid end to end. `ink` is a theme key
   * ("Accent", "Lime", "PipRun") or an index that alternates the accent and the info blue. `end` is a short label
   * placed after a line's last point ("PAK 287").
   */
  series?: ReadonlyArray<{ label: string; values: readonly number[]; ink?: number | string; end?: string }>;
  /** A line drawn over bars: the innings run rate on the run-rate chart. */
  line?: { label?: string; values: readonly number[] } | null;
  /** Wickets: a dot at (x, y). On bars a numeric `label` draws that many dots stacked up from the bar's top; `alt` draws a ring (the second side's wickets on a worm). */
  points?: ReadonlyArray<{ x: number; y: number; label?: string; alt?: boolean }>;
  /** Bowling spells on lanes: a bar from `from` to `to` on `lane`, with `wickets` dots at its end. */
  spans?: ReadonlyArray<{ lane: number; from: number; to: number; label?: string; wickets?: number }>;
  /** Names along the axis: "1–10" under bars, or a lane's or a row's name. */
  labels?: readonly string[];
  /** The extent of the across axis, for lines and spans. */
  xMax?: number;
  /** What a horizontal bar says after it, one per bar ("57* (101)"). Without it the bar says its length. */
  valueLabels?: readonly string[];
  /** The key under the drawing. Left out, two series make one entry each from their labels; `false` draws none. `alt` marks the second series' look (dashed, outlined). */
  legend?: ReadonlyArray<{ label: string; ink: string | number; dot?: boolean; stroke?: boolean; alt?: boolean }> | false;
  /** Bars drawn quiet in the run pip's grey so `highlight` (a bar's index) can stand out. */
  muted?: boolean;
  highlight?: number;
  /** A lone line's area, shaded down to the axis in the accent's subtle tint. Ignored for two lines. */
  area?: boolean;
  /** Appended to the last label on the across axis of a line ("ov"). */
  xUnit?: string;
  /** The drawing's text alternative: the chart's summary sentence. The figures table stays the way to read the numbers. */
  label?: string;
  /** Fix the drawing's width in pixels. By default it measures the column it is in. */
  width?: number;
  /** The height of lines and bars, axis labels included. 150. */
  height?: number;
  style?: React.CSSProperties;
}
/** A chart's picture, drawn at its own width so the type stays the token's size: lines, bars, horizontal bars and spans, ticks at whole values, a key with a swatch per ink. It computes no cricket. */
export declare function SeriesChart(props: SeriesChartProps): JSX.Element | null;

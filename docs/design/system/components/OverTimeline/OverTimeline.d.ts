export interface OverTimelineProps {
  lanes: Array<{ label: string; segments: Array<{ label: string; overs: number; kind?: "pace" | "spin"; selected?: boolean; sub?: string; state?: "gap" | "out" | "affected" | "done"; /** Changed by the manager on this visit: a "•" after the name. */ changed?: boolean }> }>;
  /** The first and last over on the axis. A long day reads better as two timelines, 1–45 and 46–90. */
  from?: number;
  to?: number;
  ticks?: number[];
  /** A fixed point, such as the second new ball. */
  marker?: { at: number; label: string };
  onSelect?: (lane: number, segment: number) => void;
  /** The over in play: a solid accent line. */
  now?: number;
  /** A handle on each span's right edge for dragging its length (with a keyboard Stepper beside it). */
  resizable?: boolean;
  /** A row under a lane, across the track: the selected span's editor (an EditStrip) between the ends. */
  slot?: React.ReactNode;
  /** The lane the slot opens under; the selected span's lane when unset. */
  slotLane?: number;
  labelWidth?: number;
  style?: React.CSSProperties;
}
export interface OverTimelineLegendProps {
  /** The marks to explain, in order; a kind's own words unless `label` says otherwise. */
  items: Array<"pace" | "spin" | "changed" | "marker" | "field" | { kind: "pace" | "spin" | "changed" | "marker" | "field"; label?: string }>;
  /** The list's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/** Spans laid along the overs of a day, one lane per end or kind of bowling. */
export declare function OverTimeline(props: OverTimelineProps): JSX.Element;
export declare namespace OverTimeline {
  /** The timeline's key: Pace, Spin, "• changed by you", the dashed new-ball line, the selected field. */
  function Legend(props: OverTimelineLegendProps): JSX.Element;
}

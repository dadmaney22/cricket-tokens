export interface CalendarGridDay {
  /** The number as shown: "4", or "1 Jun" on the first of a month. */
  day: string;
  /** The day's accessible name: its date and its items in words ("Thursday 4 June, 1st Test, day 1"). */
  label?: string;
  /** In the month either side: faded. */
  other?: boolean;
  /** The world's today: an accent ring and "today" in words. */
  today?: boolean;
  /** The day chosen: the key fill. */
  selected?: boolean;
  /** match (accent, ball), deadline (warning, alert), minor (neutral, ball: the A side's), training (neutral, dumb: "Nets · 2", "Light"), recovery (neutral, bed), press (neutral, mic: a press conference's day); each a pill Tag with its Icon and word. */
  events?: Array<{ kind: "match" | "deadline" | "minor" | "training" | "recovery" | "press"; label: string; icon?: string }>;
}
export interface CalendarGridProps {
  /** Whole weeks from Monday: 14 days for the fortnight, 35 or 42 for a month. */
  days?: CalendarGridDay[];
  /** The grid's name: "June 2026". */
  label?: string;
  weekdays?: string[];
  onSelect?: (day: CalendarGridDay, index: number) => void;
  style?: React.CSSProperties;
}
/** The manager's diary as a grid of days: his matches, his deadlines, his side's training days and his press conferences, a month, a fortnight or a week. */
export declare function CalendarGrid(props: CalendarGridProps): JSX.Element;

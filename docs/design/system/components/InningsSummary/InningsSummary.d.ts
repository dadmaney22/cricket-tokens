export interface InningsSummarySession {
  /** "Morning". */
  name: string;
  /** "29". */
  overs: string;
  /** "98 for 2". */
  score: string;
  /** "3.38". */
  runRate: string;
}
export interface InningsSummaryProps {
  /** innings (default): a batter's Fours, Sixes and Strike rate, then Dot balls and In control. session: a session's or a day's Overs, Runs, Wickets and Run rate. */
  variant?: "innings" | "session";
  /** The batter's name: the heading is "Shafique's innings". */
  name?: string;
  /** The heading in the session form, or in place of the name's: "The morning session", "The day". */
  heading?: string;
  fours?: React.ReactNode;
  sixes?: React.ReactNode;
  /** "46.08". */
  strikeRate?: React.ReactNode;
  /** Dot balls, 0 to 1: a Meter with its percentage. Left out when null. */
  dots?: number | null;
  /** In control, 0 to 1. Left out when null. */
  control?: number | null;
  overs?: React.ReactNode;
  runs?: React.ReactNode;
  wickets?: React.ReactNode;
  runRate?: React.ReactNode;
  /** The day's sessions, a raised line each, in place of the fours, sixes and dots row. */
  sessions?: InningsSummarySession[];
  style?: React.CSSProperties;
}
/** An innings, a session or a day at a glance: a heading over one bordered box of figures and Meters. */
export declare function InningsSummary(props: InningsSummaryProps): JSX.Element;

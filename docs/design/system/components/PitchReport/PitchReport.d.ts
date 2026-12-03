export interface PitchReading {
  /** A condition Icon: "seam", "turn", "bounce", "cracks", "swing"; in a forecast "sun", "part-cloud", "cloud", "rain". */
  icon: string;
  /** The trait or the day: "Turn", "Day 1", "Days 2–3". */
  label: string;
  /** A hedged sentence, its verb the confidence: "Turn should grow from day three"; a day: "Cloudy · humid · 27°". */
  text: string;
}
export interface PitchReportProps {
  /** The card's title: "Pitch report" (the team sheet), "This strip", "The hosts' strip". */
  title?: string;
  /** What the reading is: "Estimate", "Expected", "Morning reading". A word in the note ink in the head. */
  basis?: string;
  /** The two strongest traits: "Firm, with little grass". */
  headline?: string;
  /** Up to four traits, each an icon, a name and a hedged sentence. */
  traits?: PitchReading[];
  /** The day's forecast by day, under a rule headed "Forecast" (the team sheet, on match day). */
  forecast?: PitchReading[];
  /** One footnote: where, or what the reading is ("National Stadium, Karachi · square 64 m · straight 72 m"). */
  note?: string;
  style?: React.CSSProperties;
}
/** The reading of a strip: its basis, headline, traits in hedged words, an optional forecast and a note. */
export declare function PitchReport(props: PitchReportProps): JSX.Element;

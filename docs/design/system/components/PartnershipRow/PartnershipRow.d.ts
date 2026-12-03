export interface PartnershipRowProps {
  /** stand: one row of the Stats tab's Partnerships (review item 31): both batters either side of a bar scaled to the best stand. */
  variant?: "row" | "stand";
  /** The wicket's ordinal: "3rd". */
  ordinal: string;
  /** The stand form's batter in first, on the left: { name, figure: "19 (40)" }. */
  first?: { name: string; figure: string };
  /** The stand form's partner, on the right. */
  second?: { name: string; figure: string };
  /** The stand form's bar against the innings' best stand, 0 to 1. */
  scale?: number;
  /** The stand form's runs at the right, in the display face: "134*". */
  total?: string;
  /** Its balls after it: "(239)". */
  balls?: string;
  /** The stand's segments in order: the first-named batter's runs, the second's, the extras. Each is as long as its runs; a part with none draws nothing. */
  parts: readonly number[];
  /** What the bar says after it: "64 (112)", "57* (101)" while it stands. The row form's; the stand form says `total`. */
  value?: string;
  /** The key line under the bar, one swatch per segment: each batter with his runs (balls), then the extras. `ink` is a theme key ("Accent", "Lime", "PipRun") and also colours the segment of the same index. */
  legend?: ReadonlyArray<{ label: string; ink: string }>;
  /** The row said in words, its accessible name: "3rd wicket partnership: 64 (112); Duckett 38 (61), Crawley 23 (51), extras 3". */
  label?: string;
  style?: React.CSSProperties;
}
/** One stand as a row of the Partnerships chart, drawn the chart's way and nowhere else: ordinal, the bar of runs end to end, the figure, and the key. */
export declare function PartnershipRow(props: PartnershipRowProps): JSX.Element;

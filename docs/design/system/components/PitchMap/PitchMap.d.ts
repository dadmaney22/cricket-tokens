export interface PitchMapMark {
  /** 0 to 1 across the pitch. */
  x: number;
  /** 0 (batter's end, yorker) to 1 (bowler's end, short). */
  y: number;
  ballInOver?: number;
  wicket?: boolean;
}
export interface PitchMapProps {
  marks?: ReadonlyArray<PitchMapMark>;
  colourByBall?: boolean;
  /**
   * The spell's earlier balls, ghosted under the over's discs: small and faint, no number. Same frame as `marks`.
   * Nothing is drawn when left out.
   */
  previous?: ReadonlyArray<{ x: number; y: number }>;
  /** Push overlapping discs apart until none cover another, by a few pixels at most. Off by default: the map draws each disc where the ball pitched. */
  spread?: boolean;
  /**
   * Where the yorker, full, good and short bands change, in metres from the batter's stumps. The game sends its own
   * (the engine's are 1.5, 4.3 and 7.1) so a ball it called good is drawn and counted in the good band. Default
   * 1.5, 4.5 and 7, the concept's sample.
   */
  bands?: readonly [number, number, number];
  /** Show the ball-in-over colour key below the pitch. */
  keyed?: boolean;
  /** Pixels. Under 140 the band names and counts are dropped. */
  width?: number;
  style?: React.CSSProperties;
}
/**
 * Where a bowler's deliveries pitched: length bands, numbered discs by ball in the over.
 * @startingPoint section="Organisms" subtitle="Pitch map with length bands" viewport="360x420"
 */
export declare function PitchMap(props: PitchMapProps): JSX.Element;

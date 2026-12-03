export interface TickerProps {
  /** What the game is doing: "Advancing". */
  label?: string;
  /** Matches played so far: the work's own count. */
  done?: number;
  /** Matches to play: the work's own count. Nought before it is known. */
  total?: number;
  /** The latest results, newest first: { id, text }, `id` being what the row is (a fixture). */
  items?: Array<{ id: string; text: string }>;
  style?: React.CSSProperties;
}
/** The results ticker while the season advances: the seam turning, a bar of the work's real progress, and the world's results arriving. */
export declare function Ticker(props: TickerProps): JSX.Element;

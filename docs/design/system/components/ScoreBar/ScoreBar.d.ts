export interface ScoreBarProps {
  /** A scoreboard names the side that is BATTING. */
  battingSide?: string;
  score?: string;
  overs?: string;
  standing?: string;
  fixture?: string;
  partnership?: string;
  runRate?: string;
  lastTen?: string;
  /** Below --layout-tall-height the bar drops to one line: score, overs, standing, nothing else. */
  collapsed?: boolean;
  style?: React.CSSProperties;
}
/**
 * The live score, persistent on every screen while a match is live.
 * @startingPoint section="Organisms" subtitle="Live score bar, full and collapsed" viewport="900x180"
 */
export declare function ScoreBar(props: ScoreBarProps): JSX.Element;

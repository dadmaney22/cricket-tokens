export interface TileProps {
  title?: React.ReactNode;
  /** On the right of the title: a sample size, a filter. */
  aside?: React.ReactNode;
  /** An innings tile: the score, large. */
  score?: React.ReactNode;
  /** Under the score: "Pakistan · 1st innings". */
  caption?: React.ReactNode;
  /** Label-value lines under the score. */
  lines?: Array<{ label: React.ReactNode; value: React.ReactNode }>;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A small bordered panel for one figure or one small chart. */
export declare function Tile(props: TileProps): JSX.Element;

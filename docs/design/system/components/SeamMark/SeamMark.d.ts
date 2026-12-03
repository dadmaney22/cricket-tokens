export interface SeamMarkProps {
  /** The mark's size in pixels. 24 by default. */
  size?: number;
  /** Names the work for a reader ("Advancing"); without it the mark is decoration beside words that say it. */
  label?: string;
  style?: React.CSSProperties;
}
/** The loading mark: a cricket ball turning on its seam, in place of any spinner while the game works. */
export declare function SeamMark(props: SeamMarkProps): JSX.Element;

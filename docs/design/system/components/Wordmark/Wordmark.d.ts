export interface WordmarkProps {
  /** The drawn height in pixels; the width follows (1000 : 190). Below 32 the stitches are dropped and the ridge carries the seam alone. Default 64. */
  height?: number;
  /** The image's name; "Total Cricket". `null` makes it decoration beside text that already says the name. */
  label?: string | null;
  /** Plays the launch once: the halves part and settle (--duration-ceremony). Any key or click shows it settled. Whether it plays is the screen's (once per launch). */
  intro?: boolean;
  style?: React.CSSProperties;
}
/** The Total Cricket wordmark: the name cut through the x-height, the halves parted, the gap stitched in the accent. An atom; drawn, never typed. */
export declare function Wordmark(props: WordmarkProps): JSX.Element;

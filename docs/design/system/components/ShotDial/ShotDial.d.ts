export interface ShotDialProps {
  /** Degrees clockwise from straight down the ground. From BallEvent's real spatial data. */
  angle?: number;
  ballInOver?: number;
  /** Only true while a SINGLE OVER is shown. Across an innings six colours repeat against nothing. */
  colourByBall?: boolean;
  wicket?: boolean;
  size?: number;
  style?: React.CSSProperties;
}
/** Which way the ball went. A circle and a line, nothing else. */
export declare function ShotDial(props: ShotDialProps): JSX.Element;

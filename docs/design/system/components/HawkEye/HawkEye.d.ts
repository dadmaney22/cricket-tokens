export interface HawkEyeProps {
  /** Where it pitched: [lateral -1 off to 1 leg, length 0 at the batter's stumps to 1 at the bowler's]. */
  pitch?: [number, number];
  /** Lateral at release, same scale. Over the wicket to a right-hander is about 0.3. */
  release?: number;
  /** Lateral at the stumps: 0 middle, -0.35 off stump, 0.35 leg stump. */
  stumps?: number;
  /** Height at the stumps, 1 being the top of the stumps. */
  height?: number;
  /** The plan's target, same scale as `pitch`, when this is your bowler. */
  plan?: [number, number];
  /** The ball in words under the views, built beat by beat: the commentary's clauses, how many have landed, and the result's tone. */
  caption?: { beats: string[]; shown?: number; tone?: "wicket" | "boundary" | "drop" };
  /** How much of the path may be drawn yet, for a ball still being watched: "none" no ball, "pitch" as far as the bounce, "whole" (the default) on to the stumps. */
  flight?: "none" | "pitch" | "whole";
  /** The accessible name: "Hawk-Eye, 51.6, Bashir to Masood: good length, middle and off, hitting middle". It should say no more than `flight` shows. */
  label?: string;
  /** The ball hit the stumps, or would have and was given out lbw (the engine's dismissal): the stumps light once the path is whole. */
  struck?: boolean;
  /** Where the ball struck the pad, [lateral, length, height] in the pitch's frame, from the engine's geometry: the path stops there and the projection to the stumps is drawn dashed once the path is whole. */
  pad?: [number, number, number];
  /** It never pitched: no bounce to ripple. */
  fullToss?: boolean;
  style?: React.CSSProperties;
}
/** One delivery from behind the bowler and side on. */
export declare function HawkEye(props: HawkEyeProps): JSX.Element;

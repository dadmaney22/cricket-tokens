/** A point on the ground, in metres, in the ground's own frame: x across, z along the pitch (its middle at 0). */
export interface AerialPoint {
  x: number;
  z: number;
}

/** One instant of a delivery, already interpolated by the screen. The part draws it and owns no clock. */
export interface AerialFrame {
  /** "RunUp" draws the bowler coming in and no ball; "Done" is the delivery's end; any other draws the ball. */
  phase: string;
  /** True at the delivery's end, where a screen's phases do not use "Done". */
  done?: boolean;
  /** The ball: x and z on the ground, y its height in metres. */
  ball: { x: number; y: number; z: number };
  /** The bowler at this instant. */
  bowler?: AerialPoint | null;
  /** The one fielder going to the ball, by the `id` he has in `field`, where he is now. */
  fielder?: (AerialPoint & { id: string | number }) | null;
  /** The striker and the non-striker at this instant; `out` once the game has marked him out. */
  batters?: Array<AerialPoint & { striker: boolean; out?: boolean }>;
  /** The ball has bounced. */
  pitched?: boolean;
  /** Runs completed so far, as the game counted them. */
  runs?: number;
  /** How many points of `path` the ball has passed: the trail drawn behind it. */
  trail?: number;
}

export interface AerialGroundProps {
  /** The venue's boundaries in metres: the rope is an ellipse of these. */
  dimensions?: { square: number; straight: number };
  /**
   * Everyone the fielding side has on the field, where the game put them, in metres. `role` marks the keeper (a
   * second ring round his cap) and the bowler (who follows `frame.bowler` while a ball is bowled). `label` is the
   * position in cricket's own words and `name` the man's, for the label a pointer or the keyboard ring shows.
   */
  field?: Array<AerialPoint & { id: string | number; role?: "keeper" | "fielder" | "bowler"; label?: string; name?: string }>;
  /** The two batters at rest. The striker stands on a solid accent ring, his partner on a hollow plain one. */
  crease?: Array<AerialPoint & { id: string | number; striker: boolean; out?: boolean; name?: string }>;
  /** The ball in flight; null at rest. */
  frame?: AerialFrame | null;
  /**
   * The whole path of the ball on screen, in order, for the trail and the still form. A point may say what it is:
   * `at: "pitch"` where the ball bounced, `at: "bat"` where the stroke began.
   */
  path?: Array<{ x: number; y: number; z: number; at?: "release" | "pitch" | "bat" }>;
  /**
   * What the ball came to, drawn only once the frame has reached it: a four or six marks the rope and starts the
   * crowd's wave; `stumps` breaks the striker's stumps; `caughtBy` rings the catcher; `dropped` rings the fielder
   * the ball reached in the warning colour.
   */
  outcome?: { boundary?: 4 | 6 | null; wicket?: string | null; stumps?: boolean; caught?: boolean; caughtBy?: string | number | null; dropped?: boolean } | null;
  /** Which end is being bowled from: 0 the bowler at +z, 1 at -z. The umpires stand by it. */
  end?: 0 | 1;
  /** The two sides' codes: the caps take their colour tokens (`--team-eng`). */
  teams?: { batting?: string; fielding?: string };
  ball?: "red" | "white";
  /** The light and the weather, set by the game: never from a clock the game does not model. */
  ambience?: { light: "day" | "evening" | "night"; lights: boolean; rain: boolean; covers: boolean; playersOff: boolean };
  /** Reduced motion: the ball is drawn whole and held (the still form), and nothing moves by itself. */
  still?: boolean;
  /** Freezes what moves by itself (a turn easing, the field's glide, the crowd's wave, the rain). */
  paused?: boolean;
  /** How far the ground is turned, in degrees. Controlled. */
  rotation?: number;
  /** The turn Home returns to. */
  home?: number;
  onRotate?: (degrees: number) => void;
  /** The person ringed: a rail's selected player, by his `id`. */
  selected?: string | number | null;
  /** A person was clicked, or chosen with Enter on the keyboard ring. */
  onPick?: (id: string | number) => void;
  /** Enter was pressed while a ball was in flight: the screen may skip it. */
  onSkip?: () => void;
  /** No 2D canvas could be had: called once, and `fallback` is drawn in the part's place. */
  onUnavailable?: () => void;
  /** What to draw where there is no canvas: the flat Ground. */
  fallback?: React.ReactNode;
  /** The figure's accessible name. It never names a result. */
  label?: string;
  /** The longer description: who is batting and bowling, the field in words, the men at the crease. */
  describe?: string;
  style?: React.CSSProperties;
}

/** The ground seen from above in 2.5D, turning through 360 degrees, with one ball drawn on it. */
export declare function AerialGround(props: AerialGroundProps): JSX.Element;

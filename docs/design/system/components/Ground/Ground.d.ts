export interface GroundProps {
  /**
   * x and y in 0–1, the keeper's end at the top (a right-hander's off side on the left). Labels are cricket's
   * own: 1sl, gly, cov, mid-off. `keeper` draws the accent dot; every other man is the text colour.
   */
  fielders?: Array<{ x: number; y: number; label: string; below?: boolean; keeper?: boolean; /** Never picked up by a drag or the keyboard. */ fixed?: boolean }>;
  /**
   * A wagon wheel from BallEvent, never a plausible-looking scatter: spokes from the striker's stumps at the
   * top of the pitch, `angle` 0 straight back past the bowler, 90 square on the off side.
   */
  shots?: Array<{ angle: number; runs: number }>;
  /**
   * Wedges shaded from the striker's stumps to the rope, each named and figured beyond it (the wagon wheel's eight
   * sectors). `from` and `to` are in the shots' own angle (an equal split of the circle when left out); `weight`
   * is 0 to 1, the sector's runs against the busiest's, and 0 draws no wedge; `value` is the counted figure printed
   * with `label`; `peak` lights it in the accent. The part counts nothing. The ground is drawn a little smaller to
   * make room for the words.
   */
  sectors?: ReadonlyArray<{ label: string; value?: string | number; weight?: number; peak?: boolean; from?: number; to?: number }>;
  /**
   * One instant of a delivery drawn over the ground, the app's DeliveryFrame. Positions are { x, y } in the same 0 to 1
   * frame as the fielders. `phase` "RunUp" draws the bowler (a negative dot) and no ball; any other draws the ball, its
   * size its `height` in metres. `trail` is the path so far, a muted line; `pitched` rings the trail's second point
   * (where it bounced); `fielder` is the man converging on it, or several, in the accent. The part owns no clock: the
   * screen steps the frame, and holds it still under prefers-reduced-motion.
   */
  frame?: {
    phase?: "RunUp" | "InFlight" | "OffThePitch" | "Stroke" | "Chase" | string;
    ball?: { x: number; y: number };
    height?: number;
    bowler?: { x: number; y: number };
    fielder?: { x: number; y: number } | ReadonlyArray<{ x: number; y: number }> | null;
    trail?: ReadonlyArray<{ x: number; y: number }>;
    pitched?: boolean;
    /**
     * The striker and the non-striker at this instant, in the fielders' frame: hollow rings in the text colour (a batter
     * reads apart from a fielder by shape), dashed and faint when `out`. Drawn in every phase, the run-up included. The
     * game places them, running included; the part decides no end. Said in the figure's description, `label` first.
     */
    batters?: ReadonlyArray<{ x: number; y: number; /** The batter who faced the ball. */ striker?: boolean; out?: boolean; label?: string }>;
    /** Runs the batters have completed by this instant, written beside the pitch while above 0. Counted by the game. */
    runs?: number;
  } | null;
  /**
   * Makes the field movable: called once with the fielder's index in `fielders` and where he was put down, in the
   * fielders' own 0 to 1 frame, when a drag ends or a keyboard drop is made. The part decides nothing: the game snaps
   * the spot to a named position, refuses an illegal one and sends the new `fielders` back. With it the men are focusable
   * (one tab stop, arrows along them, Enter or Space picks one up, arrows move him, Enter or Space puts him down,
   * Escape puts him back) and the figure is a group rather than an image.
   */
  onMove?: (index: number, at: { x: number; y: number }) => void;
  /** How near a press must land to a fielder to pick him up, in pixels. 10, the app's. */
  grip?: number;
  /** How far an arrow key moves a held fielder, as a fraction of the ground; Shift takes five steps. 0.02. */
  step?: number;
  /** A sentence about where a held fielder is, announced politely after each move and the drop: "Nearest position: gully". */
  describe?: (index: number, at: { x: number; y: number }) => string;
  /** "Off side" and "Leg side" at the ground's foot, each on its own side. */
  sides?: boolean;
  /** The sides' words swapped for a left-hander (his field is mirrored by the game before it is drawn). */
  leftHanded?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/**
 * The field set, and where the shots went. Drawn from the same event stream the engine resolves the cricket with.
 * @startingPoint section="Organisms" subtitle="The ground with field placings" viewport="420x440"
 */
export declare function Ground(props: GroundProps): JSX.Element;

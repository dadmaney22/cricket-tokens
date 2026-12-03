export interface AimPitchProps {
  /** [line, length], in the batter's terms: line 0 wide outside off, 1 outside off, 2 fourth stump, 3 stumps, 4 leg side; length 0 full toss, 1 yorker, 2 full, 3 good length, 4 back of a length, 5 short. null: none chosen, the bowler's own choice. */
  selected?: [number, number] | null;
  side?: "over" | "round";
  hand?: "RHB" | "LHB";
  onSelect?: (cell: [number, number]) => void;
  onSide?: (side: "over" | "round") => void;
  style?: React.CSSProperties;
}
/** Where to bowl at a batter: the game's five lines by its six lengths on the pitch, plus over or round the wicket. */
export declare function AimPitch(props: AimPitchProps): JSX.Element;

export interface ApproachStepperProps {
  /** 1 to max. */
  value?: number;
  min?: number;
  max?: number;
  /** One word per step. Default: Contain, Dry up, Balanced, Attack, All out. */
  words?: string[];
  label?: string;
  onChange?: (value: number) => void;
  style?: React.CSSProperties;
}
/** How hard a batter is told to play, 1 to 5, as a column of cells with plus and minus. */
export declare function ApproachStepper(props: ApproachStepperProps): JSX.Element;

export interface AttributeBarProps {
  name?: string;
  value?: number;
  max?: number;
  /** With `high`, draws the certainty band and prints a RANGE instead of a point. Omit both when the player is fully known. */
  low?: number;
  high?: number;
  highlight?: boolean;
  /** Shades the row in proportion to the value, so a column of twenty reads as a shape before it reads as numbers. */
  rowFill?: boolean;
  style?: React.CSSProperties;
}
/**
 * An attribute, and how well it is known. Precision is a claim about knowledge — only make it where the game can back it.
 * @startingPoint section="Molecules" subtitle="Attribute bars, known and uncertain" viewport="700x220"
 */
export declare function AttributeBar(props: AttributeBarProps): JSX.Element;

export interface AttributeRowProps {
  label: string;
  /** A graded number 1 to 20, for technical and physical attributes. */
  value?: number;
  /** A range [low, high], for mental and hidden attributes. */
  range?: [number, number];
  /** An attribute this role leans on: mint tint and a 3px mint left edge. */
  isKey?: boolean;
  /** A small triangle for a recent rise. */
  up?: boolean;
  style?: React.CSSProperties;
}
/** One attribute: a graded number in a dark box, or a range for what scouts only know to a band. */
export declare function AttributeRow(props: AttributeRowProps): JSX.Element;

export interface BattingLadderProps {
  /** The best slot, 1 to count. Solid mint. */
  best?: number;
  /** Slots he is comfortable in. A mint tint. */
  comfortable?: number[];
  count?: number;
  style?: React.CSSProperties;
}
/** Where he bats, as the 11 slots of the order. Best slot solid mint, comfortable slots tinted. */
export declare function BattingLadder(props: BattingLadderProps): JSX.Element;

export interface BreadcrumbProps {
  /** The path taken to this screen, oldest first. The last entry is the current screen and is not a link; every other is a link back to the screen it names (`value`, or its label). */
  trail?: Array<string | { label: string; value?: string }>;
  /** Called with a crumb's value (or label) when it is pressed. */
  onNavigate?: (value: string) => void;
  /** Past this many crumbs (default 4) the middle ones fold into an ellipsis link that shows the whole trail in place. */
  max?: number;
  style?: React.CSSProperties;
}
/** The path taken to a detail screen, so the band never claims you are on the screen underneath. */
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;

export interface ButtonProps {
  /** primary is filled mint, AT MOST ONE PER SCREEN. emphasis is the accent's subtle tint and edge with ordinary ink: a lead that is not the one primary, or a control the size of a card. default is bordered, the everyday control and every secondary action. quiet is text only. danger is bordered in the negative colour, for an action that loses something. alert is the primary action in the warm fill when a decision is waiting (ContinueButton). row is a line of a list you press to choose it: full width, left-aligned, the body weight. (ghost is read as default; link is an earlier variant kept until its callers move.) */
  variant?: "primary" | "emphasis" | "default" | "quiet" | "danger" | "alert" | "row";
  /** regular is the control size; small is for a toolbar or a row; large is the display face at 18px, for the one action that moves the season on. */
  size?: "small" | "regular" | "large";
  /** An Icon name (or an element) drawn before the label. */
  icon?: string | React.ReactNode;
  /** An Icon after the words: "Open statistics" with a trailing `right` arrow (review item 29). */
  iconEnd?: string | React.ReactNode;
  children?: React.ReactNode;
  /** A second line inside the control, at the micro size: with `block` and `align="left"`, the block choice's "where this goes". */
  caption?: string;
  /** The full width of its column. With `align="left"` and a `caption`, the block choice: one of a short list of destinations (the start screen). */
  block?: boolean;
  disabled?: boolean;
  /** left puts the words at the start (the block choice); centre is the default. */
  align?: "left" | "center" | "right";
  /** The shared selection state: a row chosen, a card picked, a filter on. A selected row is the key fill and 600, with no edge. */
  selected?: boolean;
  /** A row's own state: warm is a row waiting on the manager (an inbox message that blocks play), the warning wash, kept when selected. Its words say so too. */
  tone?: "warm";
  /** A row drawn as a ledger line: a hairline under it and square corners (the inbox). */
  ruled?: boolean;
  /** A row in a bound list (role="listbox" around it, which owns the one selection and the arrow keys): role="option" with aria-selected. Drawn exactly as a row. */
  option?: boolean;
  /** The composing part's hook for placing the button and laying out what it holds; never for its look. */
  className?: string;
  onClick?: () => void;
  /** Press and hold, for a decision that cannot be taken back (declaring): `onClick` is taken only after a hold of --duration-hold-confirm, by the pointer or Space or Enter, while a fill grows across the button; letting go early cancels. A press that is not held is the confirm step: `confirm`, or else the button arms and a second press (click, tap, Space or Enter) takes the action. */
  hold?: boolean;
  /** With `hold`: the screen's own confirm step (a confirm dialog), called by a press that was not held. Without it the button arms itself. */
  confirm?: () => void;
  /** With `hold`, armed: the words it says until the second press. "Press again to confirm". */
  armedLabel?: string;
  style?: React.CSSProperties;
}
/**
 * The button, in seven variants and three sizes. Filled mint for the one primary action, a tint for a lead, bordered for everything else, a row for a line of a list.
 * @startingPoint section="Atoms" subtitle="Button variants, sizes and states" viewport="700x300"
 */
export declare function Button(props: ButtonProps): JSX.Element;

export interface CheckboxProps {
  label?: string;
  detail?: string;
  checked?: boolean;
  disabled?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
/** One independent yes/no in a list. A mint box with a tick when checked. */
export declare function Checkbox(props: CheckboxProps): JSX.Element;

export interface ContinueButtonProps {
  label?: string;
  /** A second line: what is waiting. */
  sub?: string;
  /** Warm orange, for when a decision is waiting. */
  alert?: boolean;
  /** A count in a filled circle. */
  count?: number;
  disabled?: boolean;
  onClick?: () => void;
  /** The season advancing: { done, total }, the work's own count (or true with no count yet). The seam turns in the arrow's place and a bar along the foot fills with the real progress. */
  working?: boolean | { done: number; total: number };
  style?: React.CSSProperties;
}
/**
 * The one action that moves the season on. Mint; warm orange with a count when a decision waits.
 * @startingPoint section="Molecules" subtitle="Continue, at rest and alerting" viewport="700x120"
 */
export declare function ContinueButton(props: ContinueButtonProps): JSX.Element;

interface DataTableColumn {
  key: string;
  label?: string;
  align?: "left" | "center" | "right";
  width?: number | string;
  /** Right-aligns and takes tabular figures. */
  numeric?: boolean;
  sortable?: boolean;
  wrap?: boolean;
  /** A quiet caption column that clips, in the secondary ink: the scorecard's "how out". */
  note?: boolean;
  /** The primary ink at the table size in 600, as a scorebook sets its names (board TableB). */
  strong?: boolean;
  /** Read by a screen reader in place of an empty `label`: the scorecard's dismissal column has no visible head, and is read "How out". */
  srLabel?: string;
  render?: (row: any, index: number) => React.ReactNode;
}
interface DataTableGroup {
  /** The group's label, over its columns: "This match". None: a gap, with no label and no rule. */
  label?: string;
  /** How many columns it spans, in column order. */
  span: number;
}
interface DataTableProps {
  columns?: DataTableColumn[];
  /** Labels over runs of columns, one figure still one column; each labelled group after the first column starts with a rule. */
  groups?: DataTableGroup[];
  rows?: any[];
  selected?: string | number | Array<string | number>;
  /** The keyboard-focused row. Draws the WARM GOLD ring, deliberately not the accent, because focused and selected regularly occur together. */
  focused?: string | number;
  onSelect?: (id: string | number, row: any) => void;
  sort?: { key: string; dir: "asc" | "desc" };
  onSort?: (key: string) => void;
  /** Off by default: the boards never stripe a table. */
  zebra?: boolean;
  /** The boards' 5px rows, for a table that must fit a whole side at 720. */
  dense?: boolean;
  maxHeight?: number | string;
  /** Holds the first N columns in place while the table scrolls sideways (a wide scorecard). Give them numeric widths. */
  stickyColumns?: number;
  /** Runs the first and last cells to the card's edge, for a table that is the card's body. */
  edge?: boolean;
  /** The raised strip under a scorecard, over a strong rule: items on the left divided by strong rules ("Overs 4.0 | Run rate 8.75"), an item's `note` after its value ("(Alderton, 0.2)"), and the item marked `total` on the right in the display face at the title size ("Total 35/1"). */
  /** `parts` in place of `value`: a run of figures each with its plain note, the fall of wickets ("1-0 (Alderton, 0.2)"). */
  totals?: Array<{ label: React.ReactNode; value?: React.ReactNode; note?: React.ReactNode; parts?: Array<{ value: React.ReactNode; note?: React.ReactNode }>; total?: boolean }>;
  /** The line under a table: "Yet to bat: D Quenby, B Jeavons". */
  caption?: React.ReactNode;
  /** What the first head cell says in place of the first column's label: the scorecard's "Batting" and "Bowling". */
  title?: React.ReactNode;
  /** A mark before the title: the side's Roundel (`roundel`, its code). */
  mark?: { roundel?: string };
  /** Makes an ordered list of the table: a # column (the grip, a pointer's drag handle, and the place) and a Move column (Move up, Move down). Alt+Up and Alt+Down move the focused row; each move is announced ("Zain Abbas, now 1st of 8"). Dividers and collapsed lines take no place. */
  reorder?: {
    /** Places counted from 0 among the rows that have one. The screen owns the order and passes the rows back in it. */
    onMove?: (from: number, to: number) => void;
    /** The row's name in the buttons' names and the announcement; defaults to row.name. */
    name?: (row: any) => string;
  };
  style?: React.CSSProperties;
}
/**
 * The workhorse, drawn as a scorebook: a raised head band in the display face over a strong rule, ruled rows, no stripes, every figure one weight. Sticky header, sortable columns. AT MOST THREE COLUMNS PER TABLE SHOULD CARRY A VISUAL ENCODING.
 * @startingPoint section="Organisms" subtitle="Dense sortable table with encodings" viewport="900x320"
 */
export declare function DataTable(props: DataTableProps): JSX.Element;

export interface DividerProps {
  /** rule: the faint line between rows. section: the stronger line between sections. marker: a rule that says where something falls in a list, with its label ("You last looked here"). */
  variant?: "rule" | "section" | "marker";
  /** marker only: the words at the start of the line, and the separator's name. */
  label?: string;
  /** The earlier way to say variant="section". */
  strong?: boolean;
  style?: React.CSSProperties;
}
/** A horizontal rule: faint between rows, stronger between sections. */
export declare function Divider(props: DividerProps): JSX.Element;

export interface DotProps {
  /** on-strike: before the batter facing. unread: before a message not yet opened. */
  kind?: "on-strike" | "non-striker" | "unread";
  /** An unread dot once read: keeps its place, draws nothing. */
  read?: boolean;
  /** An accessible name, when the row does not say it in words. */
  label?: string;
  style?: React.CSSProperties;
}
/** A small accent dot that marks one thing in a list: the batter on strike, an unread message. */
export declare function Dot(props: DotProps): JSX.Element;

export interface FactRowProps {
  facts: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  style?: React.CSSProperties;
}
/** The row of facts under a player's name, divided by hairlines. */
export declare function FactRow(props: FactRowProps): JSX.Element;

export interface FeaturedPerformerProps {
  name: string;
  /** One supporting fact: "Strike rate 202.63", "2 overs, economy 10.00". */
  fact?: React.ReactNode;
  /** The figure, in the display face: "77", "2-20". */
  figure: React.ReactNode;
  /** After the figure, in the secondary ink: "(38)". */
  sub?: React.ReactNode;
  /** card: a moment card's (the card avatar, the figure size); row: a Panel's (the row avatar, the title size). */
  size?: "card" | "row";
  style?: React.CSSProperties;
}
/** The best of an innings, featured on a raised row: avatar, name, one fact, the figure. */
export declare function FeaturedPerformer(props: FeaturedPerformerProps): JSX.Element;

export interface FitnessBarProps {
  /** Omit for a fit player. */
  daysOut?: number;
  daysRemaining?: number;
  detail?: string;
  dueBack?: string;
  style?: React.CSSProperties;
}
/** Days until fit, as a proportion of the lay-off, with the return date beside it. */
export declare function FitnessBar(props: FitnessBarProps): JSX.Element;

export interface FooterBarProps {
  state?: string;
  /** `pending`: a decision still open, with its date; the clock, never a tick (P5-07). */
  tone?: "positive" | "warning" | "negative" | "neutral" | "pending";
  note?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The bar under a table: a state with a glyph on the left, the actions on the right. */
export declare function FooterBar(props: FooterBarProps): JSX.Element;

export interface FormStripProps {
  /** Runs in the last 6–8 innings, oldest first. */
  innings?: number[];
  /** HIS OWN average. A fifty is a good day for a number eight and an ordinary one for a number three. */
  standard?: number;
  /** `bars` carries the score in height; `squares` is flatter and fits a table row: the player table's Last 6, the bottom step a ring (`.cm-formsq`). */
  form?: "bars" | "squares";
  figures?: boolean;
  height?: number | string;
  style?: React.CSSProperties;
}
/**
 * What he actually scored, against his own standard. RECORD, so it prints its figures.
 * @startingPoint section="Molecules" subtitle="Form as bars and as graded squares" viewport="700x150"
 */
export declare function FormStrip(props: FormStripProps): JSX.Element;

export interface GradeMarkProps {
  /** 1 to 4, or high, mid, low, poor. None (or "none") is the plain figure. */
  grade?: 1 | 2 | 3 | 4 | "high" | "mid" | "low" | "poor" | "none";
  /** pill: the number on a solid grade fill. figure: the number in the grade's colour, for a dense table. */
  variant?: "pill" | "figure";
  /** The figure; children work too. */
  value?: React.ReactNode;
  /** A minimum width for a column of pills. */
  width?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A number whose grade is part of its meaning, as a solid pill or a coloured figure. Absorbs GradePill and GradedFigure. */
export declare function GradeMark(props: GradeMarkProps): JSX.Element;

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

/**
 * The ground seen from above in 2.5D, turning through 360 degrees, with one ball drawn on it: the scene of Sit back.
 * @startingPoint section="Organisms" subtitle="The ground from above, to scale" viewport="900x560"
 */
export declare function AerialGround(props: AerialGroundProps): JSX.Element;

export interface CreaseCardProps {
  name: string;
  initials?: string;
  /** The side's code: the card's tint. */
  team?: string;
  /** striker: the filled Dot. partner: the hollow ring. None for a bowler. */
  mark?: "striker" | "partner";
  /** "93* (162)", "2-45 (14.3)": printed as given. */
  figure?: string;
  /** "Right-hand batsman, strike rate 57". */
  sub?: string;
  /** Two gauges, shown while open: each a SegmentGauge's label, value, tone and word. */
  gauges?: Array<{ label: string; value: number; tone?: "ok" | "info" | "warn" | "neg" | "mute"; word?: string }>;
  /** The small figures under the gauges, shown while open. */
  stats?: Array<{ label: string; value: React.ReactNode }>;
  /** The gauges and the figures are put away. */
  folded?: boolean;
  /** The manager's own man. */
  yours?: boolean;
  /** The button's description for a screen reader: the whole card in words. Its name is the name and figure it shows. */
  says?: string;
  /** The name was pressed. */
  onOpen?: () => void;
  style?: React.CSSProperties;
}
/**
 * One of the three cards on Sit back's score band: the striker, the non-striker or the bowler.
 * @startingPoint section="Organisms" subtitle="A band card" viewport="360x160"
 */
export declare function CreaseCard(props: CreaseCardProps): JSX.Element;

export interface MomentWordProps {
  /** "Four", "Six", "Out". Nothing is drawn without it. */
  children?: React.ReactNode;
  /** Rises with each word, so the same word twice still plays. */
  sequence?: number;
  tone?: "boundary" | "wicket";
  /** Play at x4: smaller, and for half as long. */
  fast?: boolean;
  style?: React.CSSProperties;
}
/**
 * "Four", "Six" or "Out" across the Sit back scene. It does not stop play and never takes a click.
 * @startingPoint section="Molecules" subtitle="The word across the scene" viewport="520x220"
 */
export declare function MomentWord(props: MomentWordProps): JSX.Element;

export interface DockProps {
  /** The panels, in order: an id, the word under the icon, and the Icon's name. */
  items?: Array<{ id: string; label: string; icon: string }>;
  /** The id of the panel that is open, or null. */
  value?: string | null;
  /** The id pressed, or null when the open one was pressed and closes. */
  onChange?: (id: string | null) => void;
  /** The navigation's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/**
 * The buttons down the left of Sit back, each an icon over a word, on glass. One panel is open at a time.
 * @startingPoint section="Organisms" subtitle="Six panels on glass" viewport="200x420"
 */
export declare function Dock(props: DockProps): JSX.Element;

export interface GlassRailProps {
  title: string;
  /** default 460, wide 520 (Stats), table 740 (Scorecard). Maximised fills the room the frame gives it. */
  width?: "default" | "wide" | "table";
  maximised?: boolean;
  /** Present: the head has a maximise (or restore) button. */
  onMaximise?: () => void;
  /** Present: the head has a close button, and Escape closes. */
  onClose?: () => void;
  /** The section's accessible name; the title by default. */
  label?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/**
 * One panel beside the dock in Sit back, on glass over the scene: a head, and a body that scrolls inside itself.
 * @startingPoint section="Organisms" subtitle="A panel on glass" viewport="640x420"
 */
export declare function GlassRail(props: GlassRailProps): JSX.Element;

export interface SceneFrameProps {
  /** Fills the frame, behind everything. */
  scene?: React.ReactNode;
  /** Top left. Left out while a rail is maximised. */
  title?: React.ReactNode;
  /** Top right. */
  controls?: React.ReactNode;
  /** Down the left. */
  dock?: React.ReactNode;
  /** Beside the dock. */
  rail?: React.ReactNode;
  /** Along the bottom. */
  band?: React.ReactNode;
  /** Under the band. */
  line?: React.ReactNode;
  /** The centre, over the scene; never takes a click and is hidden from a screen reader. */
  word?: React.ReactNode;
  /** A rail is maximised: it takes the window's width less the dock. */
  maximised?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/**
 * The layout of Sit back: the scene fills the window and the controls lie over it in glass.
 * @startingPoint section="Templates" subtitle="The scene, the dock, a rail and the band" viewport="1280x720"
 */
export declare function SceneFrame(props: SceneFrameProps): JSX.Element;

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

/** An area or a link in the band: a label, or the label with its state. */
export type HeaderBandItem = string | {
  label: string;
  /** Decisions outstanding there (T1 and T2 only): on an area a warm chip with the number, on a link a warm dot; the name carries the number either way ("Selection 2 decisions" for an area, which starts with what is drawn; "Squad, 2 decisions" for a link). */
  count?: number;
  /** Greyed: the place exists but not now. Still focusable; the reason is its tooltip and description. */
  reason?: string;
  /** The game will have it and does not yet: drawn as a built link, opens a placeholder screen, named "planned". */
  planned?: boolean;
};
export interface HeaderBandHistory {
  disabled?: boolean;
  /** Why it is disabled: "Nothing to go back to". */
  reason?: string;
  /** The arrow's accessible name when the screen knows where it goes: "Back to Players". Without it: "Back" or "Forward". */
  name?: string;
  onClick?: () => void;
}
export interface HeaderBandSearch {
  /** Open: the field takes the search button's place in the band, and the date's until it closes. */
  open?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (e: any) => void;
  onOpen?: () => void;
  onClose?: () => void;
  /** The field's accessible name: "Search players, sides, competitions and venues". */
  label?: string;
  /** The SearchResults hung under the field. With them the field is a combobox that controls their list. */
  results?: React.ReactNode;
  /** The results' listbox id, for aria-controls. Default "search-results". */
  listId?: string;
  /** The highlighted row's id, for aria-activedescendant, when the screen owns the highlight (give it to the results as `selected` too). None while nothing is highlighted (a shared name on top). Without it and `onActive`, the part holds the highlight. */
  activeId?: string;
  /** Down or Up in the field moved the highlight to this row: the screen that owns it sets `activeId` and the row's `selected`. */
  onActive?: (id: string) => void;
}
export interface HeaderBandProps {
  /** BRAND form: before a game exists. The mark and the name only. */
  brand?: boolean;
  /** The managed side. Its colour washes in from the left. null: no side (sacked, waiting for an offer): an empty dashed crest named "No side" and no wash. */
  team?: string | null;
  /** FULL form: the six areas. */
  main?: HeaderBandItem[];
  active?: string;
  /** FULL form: called with the name of the area pressed. Never called for a greyed one. */
  onMain?: (name: string) => void;
  /** FULL form: the second row of links, and which is current. */
  subs?: HeaderBandItem[];
  sub?: string;
  /** FULL form: called with the name of the link pressed. Never called for a greyed one. */
  onSub?: (name: string) => void;
  /** FULL form: the history arrows. */
  back?: HeaderBandHistory;
  forward?: HeaderBandHistory;
  /** FULL form: Search, the band's only tool. */
  search?: HeaderBandSearch;
  clock?: { date: string; detail: string };
  /** FULL form: props for the Continue button. */
  cont?: { label?: string; sub?: string; alert?: boolean; count?: number; working?: boolean | { done: number; total: number }; onClick?: () => void };
  /** SIMPLE form (no `main`): a title, a side roundel, a note and actions. */
  title?: string;
  side?: string;
  sideCode?: string;
  note?: string;
  actions?: React.ReactNode;
  /** The autosave's count this sitting: each new count shows "Saved" by the date, held for --duration-hold, then gone. No toast. */
  saved?: number;
  style?: React.CSSProperties;
}
/** The band across the top of every screen. Full form carries the nav, Search and Continue; the simple form is a titled band. */
export declare function HeaderBand(props: HeaderBandProps): JSX.Element;

export interface IconProps {
  /** One of: left right down up search check x plus minus bell gear users user heart smile ball bat gloves dumb trophy clip compare alert undo play pause skip field plan swap dchk dots chat whistle medic mic scope plane bed news cal sun part-cloud cloud rain bad-light swing seam turn bounce cracks thermometer wind clock medal role-opener role-batter role-keeper role-spin-allrounder role-pace-allrounder role-left-arm-spin role-swing-bowler role-fast-bowler role-off-spin role-leg-spin role-seam-bowler conditions reset list grid trend fall edit link lines target grip. */
  name: string;
  /** caret 12 (--icon-size-caret: a dropdown caret, a nav arrow), small 13 (--icon-size-small: a status mark, a button's icon), default 16 (--icon-size), tile 20 (--icon-size-tile). A pixel number is still read. Never below 11. */
  size?: "caret" | "small" | "default" | "tile" | number;
  strokeWidth?: number;
  /** Gives the icon an accessible name. Without it the icon is hidden from screen readers, because it sits beside a word. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** The 24px line icon set from the concept: 1.7px stroke, round caps and joins, currentColor, at four sizes. */
export declare function Icon(props: IconProps): JSX.Element;

export interface IconButtonProps {
  /** An Icon name. */
  icon?: string;
  /** Required: the accessible name and the tooltip. An icon never carries meaning alone. */
  label: string;
  /** quiet has no outline until hovered (a row's action, a stepper's − and +); bordered keeps one (the header band's history arrows). */
  variant?: "quiet" | "bordered";
  /** regular is --icon-button-size, small --icon-button-size-small. */
  size?: "small" | "regular";
  /** The selected state (a toggled view), drawn as the shared selection fill. */
  active?: boolean;
  disabled?: boolean;
  /** A glyph of the caller's own, for a part that draws one. */
  children?: React.ReactNode;
  /** The composing part's hook for placing it (a close at the end of a row); never for its look. */
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** A square icon action, always labelled: reorder a row, replay a ball, the − and + of a stepper. */
export declare function IconButton(props: IconButtonProps): JSX.Element;

export interface InningsSummarySession {
  /** "Morning". */
  name: string;
  /** "29". */
  overs: string;
  /** "98 for 2". */
  score: string;
  /** "3.38". */
  runRate: string;
}
export interface InningsSummaryProps {
  /** innings (default): a batter's Fours, Sixes and Strike rate, then Dot balls and In control. session: a session's or a day's Overs, Runs, Wickets and Run rate. */
  variant?: "innings" | "session";
  /** The batter's name: the heading is "Shafique's innings". */
  name?: string;
  /** The heading in the session form, or in place of the name's: "The morning session", "The day". */
  heading?: string;
  fours?: React.ReactNode;
  sixes?: React.ReactNode;
  /** "46.08". */
  strikeRate?: React.ReactNode;
  /** Dot balls, 0 to 1: a Meter with its percentage. Left out when null. */
  dots?: number | null;
  /** In control, 0 to 1. Left out when null. */
  control?: number | null;
  overs?: React.ReactNode;
  runs?: React.ReactNode;
  wickets?: React.ReactNode;
  runRate?: React.ReactNode;
  /** The day's sessions, a raised line each, in place of the fours, sixes and dots row. */
  sessions?: InningsSummarySession[];
  style?: React.CSSProperties;
}
/** An innings, a session or a day at a glance: a heading over one bordered box of figures and Meters. */
export declare function InningsSummary(props: InningsSummaryProps): JSX.Element;

export interface KeyValuesProps {
  items?: Array<{ key: string; value: React.ReactNode }>;
  style?: React.CSSProperties;
  /** Tints row icons: "accent" (the pitch), "info" (the weather). */
  tone?: "accent" | "info";
  /** Values beside their labels rather than right-aligned. */
  align?: "left" | "right";
}
/** A key and a value in a column, values right-aligned on tabular figures so the stack reads down the right edge. */
export declare function KeyValues(props: KeyValuesProps): JSX.Element;

export interface KnowledgeMeterProps {
  /** 1 to 4, ScoutingModel.LevelOf's order plus one: Barely seen, Watched a few times, Seen enough to judge, Known inside out. 0 reads as 1. */
  level?: number;
  /** A sentence in place of the level's words. `false` hides the words, only where the same words stand beside it. */
  note?: string | false;
  style?: React.CSSProperties;
}
/** How well this player is known at all: four ordered segments and the game's words for the level. It explains the stars and the ranges beside it. */
export declare function KnowledgeMeter(props: KnowledgeMeterProps): JSX.Element;

export interface LinkProps {
  /** default is the accent, a small destination ("See all"); on-name is a player's name that opens his profile, in its line's own type. */
  variant?: "default" | "on-name";
  /** With href it is an anchor; without, a button. */
  href?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
/** Text that goes somewhere: a small destination, or a player's name that opens his profile. */
export declare function Link(props: LinkProps): JSX.Element;

export interface MeterProps {
  /** 0 to 1. */
  value?: number;
  band?: "accent" | "positive" | "warning" | "negative";
  label?: string;
  figure?: string | number;
  /** ruled (default): one row, label, a flat 6px bar, the figure at the right. figure: the figure large over its label over a 2px hairline. */
  variant?: "ruled" | "figure";
  width?: number | string;
  style?: React.CSSProperties;
}
/** A proportion, small enough for a table cell: stamina, a pitch reading, a conditions gauge. */
export declare function Meter(props: MeterProps): JSX.Element;

interface PartnershipRowProps {
  /** stand: one row of the Stats tab's Partnerships (review item 31): both batters either side of a bar scaled to the best stand. */
  variant?: "row" | "stand";
  /** The wicket's ordinal: "3rd". */
  ordinal: string;
  /** The stand form's batter in first, on the left: { name, figure: "19 (40)" }. */
  first?: { name: string; figure: string };
  /** The stand form's partner, on the right. */
  second?: { name: string; figure: string };
  /** The stand form's bar against the innings' best stand, 0 to 1. */
  scale?: number;
  /** The stand form's runs at the right, in the display face: "134*". */
  total?: string;
  /** Its balls after it: "(239)". */
  balls?: string;
  /** The stand's segments in order: the first-named batter's runs, the second's, the extras. Each is as long as its runs; a part with none draws nothing. */
  parts: readonly number[];
  /** What the bar says after it: "64 (112)", "57* (101)" while it stands. The row form's; the stand form says `total`. */
  value?: string;
  /** The key line under the bar, one swatch per segment: each batter with his runs (balls), then the extras. `ink` is a theme key ("Accent", "Lime", "PipRun") and also colours the segment of the same index. */
  legend?: ReadonlyArray<{ label: string; ink: string }>;
  /** The row said in words, its accessible name: "3rd wicket partnership: 64 (112); Duckett 38 (61), Crawley 23 (51), extras 3". */
  label?: string;
  style?: React.CSSProperties;
}
/** One stand as a row of the Partnerships chart, drawn the chart's way and nowhere else: ordinal, the bar of runs end to end, the figure, and the key. */
export declare function PartnershipRow(props: PartnershipRowProps): JSX.Element;


export interface PanelProps {
  title?: string;
  aside?: React.ReactNode;
  children?: React.ReactNode;
  /** Mint title: the one panel waiting on the player. */
  asking?: boolean;
  padded?: boolean;
  flush?: boolean;
  /** Take the container's height: the header stays and the body scrolls inside the card, as a named keyboard stop. */
  fill?: boolean;
  /** Let a long title take a second line rather than trim. */
  wrapTitle?: boolean;
  /** The scrolling body's name when `fill` is set and the title is not a plain string. */
  bodyLabel?: string;
  className?: string;
  /** Leads the title: an Icon name (a role icon) or a node. */
  icon?: React.ReactNode | string;
  iconLabel?: string;
  /** Follows the title: an Icon name or a node ("… to Joe Root" and the batter's role icon). */
  trail?: React.ReactNode | string;
  trailLabel?: string;
  style?: React.CSSProperties;
}
/**
 * A card with a header: a Barlow Condensed 700 title and an aside.
 * @startingPoint section="Molecules" subtitle="Titled panel" viewport="700x200"
 */
export declare function Panel(props: PanelProps): JSX.Element;

export interface PipProps {
  /** dot, run, boundary and wicket; extra and pending are the timelines' two more. */
  outcome?: "dot" | "run" | "boundary" | "wicket" | "extra" | "pending";
  /** 24px, for a ball-feed row. */
  small?: boolean;
  children?: React.ReactNode;
  title?: string;
  /** The composing part's hook (the over's newest pip arriving); never a look of its own. */
  className?: string;
  style?: React.CSSProperties;
}
/** One delivery as a circle, the figure inside saying what happened. */
export declare function Pip(props: PipProps): JSX.Element;

export interface PitchMapMark {
  /** 0 to 1 across the pitch. */
  x: number;
  /** 0 (batter's end, yorker) to 1 (bowler's end, short). */
  y: number;
  ballInOver?: number;
  wicket?: boolean;
}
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

export interface PlayerAvatarProps {
  name?: string;
  /** Overrides the initials taken from the name. */
  initials?: string;
  /** initials: the silhouette and initials, for rows. photo: the portrait slot of a card or profile, a 2px team-colour ring. */
  kind?: "initials" | "photo";
  /** row --avatar-initials, card --avatar-photo, profile --avatar-profile. A pixel number is the earlier prop, still read. */
  size?: "row" | "card" | "profile" | number;
  /** A portrait, for the photo kind, when one exists. */
  src?: string;
  style?: React.CSSProperties;
}
/** A portrait placeholder, and it says so: initials on a neutral mark, or the photo slot. */
export declare function PlayerAvatar(props: PlayerAvatarProps): JSX.Element;

export interface PlayerCardProps {
  name: string;
  initials?: string;
  /** URL of a cut-out photo. Without it the initials show. */
  photo?: string;
  /** Team code: the 2px ring and the head wash take this side's colour. */
  team?: string;
  /** Mint border: the card is yours. */
  yours?: boolean;
  tags?: Array<{ label: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info" }>;
  figure?: { value: string; caption: string };
  children?: React.ReactNode;
  footer?: React.ReactNode;
  /** "stage": the Stage header, a smaller head on a team-colour wash fading down, the portrait ringed with a soft shadow, the name in capitals with the strike dot after it, a figure's bracket a size smaller. */
  head?: "stage";
  style?: React.CSSProperties;
  /** The decision column's card at the 720 floor: smaller photo and figure, hairline footer. */
  compact?: boolean;
  /** Grey the card's controls while it cannot act; facts stay readable. */
  dim?: boolean;
  /** One line under the name in place of tags: "LHB · Test avg 41.20". */
  sub?: string;
  /** Puts the mint on-strike dot before the name. */
  onStrike?: boolean;
  /** A line above the name: the label in the rating gold, an Icon before it ("Player of the match", "medal"). */
  eyebrow?: string | { label: string; icon?: string };
  /** His role icon after the name. */
  role?: string;
  /** The C badge after the name. */
  captain?: boolean;
  /** His ability as the StarRating, 0 to 1, on the name's line. */
  stars?: number;
  /** The figure group in place of the one figure: each a label over a display figure. */
  figures?: Array<{ label: string; value: string }>;
}
/** A player card for the match-day side rail: photo ring, name, tags, one big figure, then content. */
export declare function PlayerCard(props: PlayerCardProps): JSX.Element;

export interface RadarProps {
  /** A FIXED axis set, or the shapes are not comparable. Never mental attributes — those are hidden by design. */
  axes?: string[];
  players?: Array<{ name: string; values: number[] }>;
  max?: number;
  size?: number;
  style?: React.CSSProperties;
}
/**
 * Comparison: two players, shape first and figures second.
 * @startingPoint section="Organisms" subtitle="Two players compared across six axes" viewport="420x460"
 */
export declare function Radar(props: RadarProps): JSX.Element;

export interface RoleGlyphProps {
  /** One of the eleven PlayerArchetype values. */
  archetype?: "Opener" | "TopOrderBatter" | "MiddleOrderBatter" | "WicketKeeperBatter" | "PaceAllRounder" | "SpinAllRounder" | "FastBowler" | "FastMediumBowler" | "OffSpinner" | "LeftArmOrthodox" | "LegSpinner";
  /** Override the composition directly. */
  marks?: Array<"bat" | "pace" | "finger" | "wrist" | "part" | "gloves">;
  /** CanBowl && !IsFrontline — adds the dashed ball. */
  partTime?: boolean;
  /** L only. Right-handers are ~72% of the world, so marking the common case is noise. */
  leftHanded?: boolean;
  /** Batting position. RECORD, not opinion, so where it is known it prints. */
  order?: number;
  size?: number;
  title?: string;
  style?: React.CSSProperties;
}
/**
 * Three marks compose all eleven archetypes. A permanent fact, so NEVER coloured.
 * @startingPoint section="Molecules" subtitle="Bat, ball and gloves composing eleven roles" viewport="700x140"
 */
export declare function RoleGlyph(props: RoleGlyphProps): JSX.Element;

export interface RoleSuitabilityProps {
  roles: Array<{ name: string; /** 0 to 5 in halves. */ suits: number }>;
  /** The picked role's name. */
  value?: string;
  onChange?: (name: string) => void;
  style?: React.CSSProperties;
}
/** A list of roles he could fill: a radio to pick, stars for how well he suits, the role name. */
export declare function RoleSuitability(props: RoleSuitabilityProps): JSX.Element;

export interface RoundelProps {
  /** PAK ENG AUS IND SA NZ SL WI BAN IRE ZIM AFG; any other code takes the accent. */
  code?: string;
  /** small --roundel-size-small, regular --roundel-size, large --roundel-size-large, xlarge --roundel-size-xlarge (a side as the page's subject). A pixel number is the earlier prop, still read. */
  size?: "small" | "regular" | "large" | "xlarge" | number;
  /** The earlier way to say size="large". */
  large?: boolean;
  style?: React.CSSProperties;
}
/** A team's roundel: a circle in the team fill with the three-letter code. Never a crest. */
export declare function Roundel(props: RoundelProps): JSX.Element;

export interface RuleCardProps {
  name: string;
  /** For example "11 of 11". */
  count: string;
  /** ok met, warn close to breaking, bad broken. */
  state?: "ok" | "warn" | "bad";
  status: string;
  description?: string;
  selected?: boolean;
  style?: React.CSSProperties;
}
/** A selection rule and whether it is met: ring and glyph plus a sentence. */
export declare function RuleCard(props: RuleCardProps): JSX.Element;

export interface RuleCheckProps {
  count?: string;
  requirement?: string;
  met?: boolean;
  /** An OBJECTIVE the board asked for, not a RULE the game will refuse. Failing it is allowed, so it is a warning and never an error. */
  objective?: boolean;
  style?: React.CSSProperties;
}
/**
 * A rule the selection has to satisfy: the count, the requirement, and whether it is met.
 * @startingPoint section="Molecules" subtitle="Selection rules and board objectives" viewport="700x260"
 */
export declare function RuleCheck(props: RuleCheckProps): JSX.Element;

export interface ScoreBandProps {
  team?: { code: string };
  score: string;
  overs?: string;
  line?: string;
  versus?: { code: string; name: string; score: string };
  stats?: Array<{ label: string; value: string }>;
  /** glass: over the Sit back scene. No ground of its own, no versus column, This over centred, pips that wrap. */
  variant?: "glass";
  /** A slot at the band's right: the three CreaseCards (Sit back). */
  crease?: React.ReactNode;
  over?: { label: string; balls: Array<{ outcome: "dot" | "run" | "boundary" | "wicket" | "extra" | "pending"; label?: string }> };
  style?: React.CSSProperties;
  /** A finished match: its figures as a FigureLine at the right (run rate…). */
  figures?: Array<{ icon?: React.ReactNode | string; label: string; value: React.ReactNode }>;
  /** A finished match: a Tag such as "Play concluded". */
  tag?: React.ReactNode;
}
/** The band across the top of a match: score, other side's total, stat cards and this over. */
export declare function ScoreBand(props: ScoreBandProps): JSX.Element;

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

export interface SegmentGaugeProps {
  label?: string;
  /** Filled cells, 0 to max. */
  value?: number;
  max?: number;
  /** ok mint, info blue, warn orange, neg red; mute grey, a value that follows the team rather than his own. */
  tone?: "ok" | "info" | "warn" | "neg" | "mute";
  /** The word after the cells: Tiring, Grooved, Fresh. Always give one. */
  word?: string;
  /** "cells" (the default) or "dots": round cells with a wider gap, the same fill and tone inks. */
  shape?: "cells" | "dots";
  style?: React.CSSProperties;
  /** The live cards' form: the label in the micro style, the word in text colour. */
  micro?: boolean;
  /** A table cell's form: 6x10 cells, the word as a caption, no visible label (it stays the accessible name). */
  small?: boolean;
}
/** A five-cell state meter with a word: stamina, rhythm, settled, confidence. */
export declare function SegmentGauge(props: SegmentGaugeProps): JSX.Element;

export interface SegmentedProps {
  /** `reason` greys an option with its reason (SegmentItem's): the arrows stop on it and never choose it. `disabled` is passed over. */
  options?: Array<string | { value: string; label: string; disabled?: boolean; reason?: string; icon?: string }>;
  value?: string;
  label?: string;
  fill?: boolean;
  onChange?: (value: string) => void;
  /** "boxed" (the default) or "pill": a rounded track on a faint ground, rounded segments, a glow under the chosen one. The default is one constant in the part, so it can flip to pill in one place. */
  variant?: "boxed" | "pill";
  style?: React.CSSProperties;
}
/**
 * One question, a few exclusive answers, the answer always on show. The chosen segment is mint.
 * @startingPoint section="Molecules" subtitle="Segmented control with selected and disabled states" viewport="700x120"
 */
export declare function Segmented(props: SegmentedProps): JSX.Element;

export interface SegmentItemProps {
  /** The text, or an icon item's accessible name and tooltip. */
  label: string;
  /** An Icon name: an icon item. */
  icon?: string;
  /** text or icon (from whether an icon is given) for a segmented choice; tab for an area's tab row (the display face), page for a page's own tabs (the body face). A selected tab is an accent rule under it, with the ink and weight. area is an area of the game in the header band's nav (Barlow Condensed 700 at the nav size), the current one in the accent. */
  kind?: "text" | "icon" | "tab" | "page" | "area";
  selected?: boolean;
  /** A tab in a bound list (role="tablist" around it, which owns the one selection and the arrow keys): role="tab" with aria-selected. Drawn exactly as its kind. */
  option?: boolean;
  /** A tab's content when it carries more than its label: a roundel, a count. */
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  /** Greyed with a reason (P3): the disabled opacity, STILL focusable (aria-disabled, not disabled), the reason its tooltip and the end of its name. Pressing it does nothing. */
  reason?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** One answer in a one-of-several choice: a segment, as text or an icon, or a tab. */
export declare function SegmentItem(props: SegmentItemProps): JSX.Element;

export interface SelectOption {
  value: string;
  label: string;
  /** A leading mark: a side's Roundel (`roundel`, its code) or an Icon (`icon`, its name). The closed control shows the chosen option's mark too. */
  mark?: { roundel?: string; icon?: string };
  /** A short muted note at the option's right end: "In progress", "Not started". */
  sub?: string;
  disabled?: boolean;
}
export interface SelectProps {
  /** The label above a regular Select. */
  label?: string;
  options?: Array<string | SelectOption>;
  /** regular: a raised, bordered control. inline: smaller and borderless until hovered, for a table cell. */
  variant?: "regular" | "inline";
  /** The earlier way to say variant="inline". */
  inline?: boolean;
  /** The chosen option's value: the Select is controlled. */
  value?: string;
  /** The first option chosen in an uncontrolled Select. */
  defaultValue?: string;
  /** Called with the chosen option's value (not a DOM event: the control is not a native select). */
  onChange?: (value: string) => void;
  /** A search row heads the open list and filters it as the manager types. Default: more than ten options. */
  searchable?: boolean;
  /** The search row's words before anything is typed, the list's own ("Type to find a country", board DropB). Default "Type to find". */
  searchPlaceholder?: string;
  /** Shown open from the start: the design system's preview draws the open list (board DropB). */
  defaultOpen?: boolean;
  disabled?: boolean;
  /** What the closed control says when no option is chosen. */
  placeholder?: string;
  id?: string;
  style?: React.CSSProperties;
}
/** A dropdown, as a raised control or inline in a table row; its list is the game's own, floating over the page. */
export declare function Select(props: SelectProps): JSX.Element;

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

export interface StarRatingProps {
  /** 0 to 1. What he has shown. */
  value?: number;
  /** 0 to 1. An outlined EXTENSION beyond what he has shown, never a second rating — Player.Potential is hidden and is never resolved to a point. */
  potential?: number;
  /** A pixel number (the default 14) or a CSS length, so a token can be passed: "var(--icon-size)". */
  size?: number | string;
  label?: string;
  style?: React.CSSProperties;
}
/**
 * The honest face of an uncertain estimate. THE UNCERTAINTY IS THE DESIGN.
 * @startingPoint section="Molecules" subtitle="Ability and the potential span" viewport="700x130"
 */
export declare function StarRating(props: StarRatingProps): JSX.Element;

export interface SurfaceProps {
  /** card: a block on the canvas. panel: a section inside a card, no outline. raised: a block standing up from a card. overlay: above the page. outline: an edge and no fill, for a small block on a card. */
  variant?: "card" | "panel" | "raised" | "overlay" | "outline" | "glass";
  /** Swaps the edge for a state colour; a word inside should say the state too. */
  tone?: "default" | "negative" | "warning";
  /** --pad-card on every side. */
  padded?: boolean;
  /** The element: div by default. */
  as?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** The ground a part sits on, in five steps, with a state-coloured edge. */
export declare function Surface(props: SurfaceProps): JSX.Element;

export interface SwitchProps {
  label?: string;
  checked?: boolean;
  disabled?: boolean;
  /** Push the switch to the far edge of a row. */
  block?: boolean;
  /** small is the quiet switch for a view preference. */
  size?: "regular" | "small";
  /** The earlier way to say size="small". */
  small?: boolean;
  onChange?: (e: any) => void;
  style?: React.CSSProperties;
}
/** An on/off setting that takes effect at once. */
export declare function Switch(props: SwitchProps): JSX.Element;

export interface TabBarProps {
  tabs?: Array<string | { value: string; label: string; count?: number; external?: boolean }>;
  value?: string;
  onChange?: (value: string) => void;
  aside?: React.ReactNode;
  style?: React.CSSProperties;
  /** "page": a screen's own tab row, Inter at body size. The default is the compact row. */
  size?: "page";
  /** The tablist's accessible name. "Sections". */
  label?: string;
}
/** The second level: the screens inside the area the rail has chosen. SegmentItem tabs: display face, accent rule under the selected tab; a count is the accent pill Tag. */
export declare function TabBar(props: TabBarProps): JSX.Element;

export interface TableToolbarProps {
  children?: React.ReactNode;
  count?: number;
  countLabel?: string;
  onFilter?: () => void;
  filters?: number;
  style?: React.CSSProperties;
}
/** The strip above a table: which view of it you are looking at, and what has been filtered out. A dense table with no visible scope is a table you cannot trust. */
export declare function TableToolbar(props: TableToolbarProps): JSX.Element;

export interface TagProps {
  /** neutral a fact that is not a state, accent a good state (mint), positive a good result, negative a problem, warning needs watching, info neutral news. */
  tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info";
  /** plain (the default): no container, the word in its ink (item 3, 2026-11-23). pill: filled, for a fact that does not change (unchanged, until reviewed). */
  shape?: "plain" | "pill";
  /** state (default): the icon and the word in the tone's ink. reputation: the word alone in the tone's ink. fact: the plain word in the primary ink. */
  kind?: "state" | "reputation" | "fact";
  /** A state's kit Icon, before the word: medic (Injured), alert (Doubt, Blocks), plane (On duty), trend (In form), play (Live), check (Result), clock (Planned). It keeps a state from resting on colour alone. */
  icon?: string | React.ReactNode;
  /** Given, the Tag is the action form: a small bordered button (always a pill). */
  onClick?: () => void;
  /** The action form's selected state. */
  pressed?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** The small label: a state (icon and coloured word), a reputation (coloured word), a fact (plain word), with no container; or a filled pill. With onClick, a small bordered action. */
export declare function Tag(props: TagProps): JSX.Element;

export interface TextFieldProps {
  label?: string;
  hint?: string;
  value?: string;
  placeholder?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  style?: React.CSSProperties;
}
/** A text input. Sunken, with an accent border tint on focus and the gold ring for keyboard focus. */
export declare function TextField(props: TextFieldProps): JSX.Element;

export interface TouchArcProps {
  /** 0 to 5, from ConfidenceLedger. */
  level?: number;
  /** The second channel. `false` hides it for a table cell. */
  word?: string | false;
  style?: React.CSSProperties;
}
/** How well he believes he is going, per format. Fill AND a word. */
export declare function TouchArc(props: TouchArcProps): JSX.Element;

export interface WagonWheelProps {
  /** a: degrees from straight down the ground (clockwise). runs: 1, 2, 4 or 6. d: 0 to 1 depth for short shots. */
  shots?: Array<{ a: number; runs: number; d?: number }>;
  /** Named fielders: [x, y, label], x and y 0 to 1 across the ground. A fourth member, true, puts the name below the dot. */
  field?: Array<[number, number, string] | [number, number, string, boolean]>;
  /** Place each name where it clears the names and dots already drawn (above, below, right, left). Off by default. */
  spread?: boolean;
  /** The drawing's own coordinate space and its largest width: a number, not a CSS length. The svg is 100% of its container up to it. */
  width?: number;
  /** The drawing's own coordinate space: a number, not a CSS length. */
  height?: number;
  /** The moment card's drawing, 300 by 260 (board CardMilestone), for a screen, which may not pass numbers. */
  card?: boolean;
  style?: React.CSSProperties;
}
/** Where a batter scores: a line from the pitch to each scoring shot. Mint lines are boundaries. */
export declare function WagonWheel(props: WagonWheelProps): JSX.Element;

export interface WorkloadGaugeProps {
  overs?: number;
  /** The part of `overs` bowled in nets (P3-01): the fill splits, the nets hatched; the caption prints "72 match, 12 nets". */
  nets?: number;
  /** InjuryModel.HeavyWorkloadOvers itself, not a display constant. */
  safe?: number;
  ceiling?: number;
  /** false drops it where a column head already names the window. */
  windowLabel?: string | false;
  style?: React.CSSProperties;
}
/** Rolling 30-day overs against the safe band, match and nets apart when given. RECORD, so the figure prints; past the line it says so. */
export declare function WorkloadGauge(props: WorkloadGaugeProps): JSX.Element;

// ── Match day additions (P2-07) ──
interface SpellFiguresProps {
  /** "This spell", "Current spell", "Today". */
  label?: string;
  overs: number | string;
  maidens: number;
  runs: number;
  wickets: number;
  /** Two decimals, as a string. Omit to leave the economy off. */
  economy?: string;
  style?: React.CSSProperties;
}
/** A bowler's figures as one line: O–M–R–W, then the economy. */
export declare function SpellFigures(props: SpellFiguresProps): JSX.Element;

interface ConditionsRowProps {
  /** The short reading: "Sunny, swing a little". */
  summary: string;
  /** An Icon for the sky, beside the word. Optional. */
  icon?: React.ReactNode;
  open?: boolean;
  onToggle?: () => void;
  /** The full reading as [label, value] pairs, each a word: Ball, Sky, Swing, Seam, Turn, Bounce. */
  details?: Array<[string, string]>;
  /** Beside the popover's title: "Day 2, afternoon". */
  session?: string;
  /** A line under the reading on what has moved: "Swing has picked up since lunch." */
  note?: string;
  style?: React.CSSProperties;
}
/** The day's conditions in one line that opens the full reading as a Popover floating over the screen. */
export declare function ConditionsRow(props: ConditionsRowProps): JSX.Element;

interface CheckStripProps {
  title?: string;
  /** One per area. `action` is shown on a failing item, usually a quiet "Fix" button. */
  items: Array<{ area: string; ok: boolean; text: string; action?: React.ReactNode }>;
  style?: React.CSSProperties;
}
/** A row of readiness checks, ready or what to fix. */
export declare function CheckStrip(props: CheckStripProps): JSX.Element;

interface IssueListProps {
  items: Array<{ tone?: "negative" | "warning"; title: string; text?: string; action?: React.ReactNode }>;
  /** The list's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/** Problems that need a decision, each with its action. */
export declare function IssueList(props: IssueListProps): JSX.Element;

interface PickListProps {
  /** `sub` may be a part, as career setup's reputation is a Tag (item 3, 2026-11-23). */
  items: Array<{ value: string; label: string; sub?: React.ReactNode; icon?: string | React.ReactNode; out?: boolean; group?: string }>;
  value?: string;
  onChange?: (value: string) => void;
  /** "Create new field". Omit for no create button. */
  createLabel?: string;
  onCreate?: () => void;
  /** Each sub under its name rather than on its right: subs too long to share the line (the fields library). */
  stacked?: boolean;
  /** A bound list: role="listbox" with one tab stop, each item a Button row `option`, each headed group a role="group". The screen owns the arrows, Home, End and type-ahead. */
  option?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/** A library list: pick one to edit beside it, with an optional create action at the end. */
export declare function PickList(props: PickListProps): JSX.Element;

interface ApproachSliderProps {
  /** 1 Block, 2 Rotate, 3 Attack, 4 Go hard. */
  value: 1 | 2 | 3 | 4;
  /** The batter follows the team: the value is the team's, drawn grey. */
  team?: boolean;
  onChange?: (value: number) => void;
  /** Puts a batter with his own value back on the team's. */
  onReset?: () => void;
  /** The accessible name: "Shan Masood against spin". */
  label?: string;
  style?: React.CSSProperties;
}
/** A four-step approach slider for a table cell, with a grey "follows the team" state. */
export declare function ApproachSlider(props: ApproachSliderProps): JSX.Element;

interface PictureChoiceProps {
  options: Array<{ value: string; label: string; sub?: string; picture?: React.ReactNode }>;
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  style?: React.CSSProperties;
}
/** Choose one option by its picture. */
export declare function PictureChoice(props: PictureChoiceProps): JSX.Element;

interface PlayFooterProps {
  /** "End of over 14. Play stopped." */
  state: string;
  /** "Over 15 · Salman Agha from the second end". */
  next?: string;
  /** The match is over: the footer is the way to the summary. */
  done?: boolean;
  step?: "Ball" | "Over";
  onStep?: (step: string) => void;
  onSkip?: () => void;
  /** "Play on", "Bowl the over", "Continue to the match summary". */
  primary?: string;
  onPrimary?: () => void;
  style?: React.CSSProperties;
}
/** The state of play and its controls, across the foot of a live screen. */
export declare function PlayFooter(props: PlayFooterProps): JSX.Element;

interface ViewBarProps {
  /** "Overview", "Combined", "Batting", "Bowling". */
  views: string[];
  value?: string;
  onChange?: (view: string) => void;
  /** The table's controls on the right: Columns, the format and period filters. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The views of a player table, with its controls on the right. */
export declare function ViewBar(props: ViewBarProps): JSX.Element;

interface InningsStripProps {
  /** Summary, then one per innings with the side's code and score, then Players and Ratings. */
  items: Array<{ value: string; label: string; code?: string; score?: string }>;
  /** "tabs" (post-match) or "chips" (the live scorecard). */
  variant?: "tabs" | "chips";
  value?: string;
  onChange?: (value: string) => void;
  label?: string;
  style?: React.CSSProperties;
}
/** Tabs to pick the whole match or one innings. */
export declare function InningsStrip(props: InningsStripProps): JSX.Element;

interface RowMenuProps {
  /** The man the menu is for: "Babar Azam · No. 4", "Mir Hamza · reserve". */
  title?: string;
  items: Array<{
    label?: string;
    /** An Icon name before the label: "role-keeper", "swap", "up", "down", "user". */
    icon?: string;
    /** A subscript on the icon: the new-ball "1" and "2". */
    sub?: string;
    /** A letter or number in a small square instead of an icon: "C" (filled), "12". */
    badge?: string;
    /** Draws the badge outlined rather than filled (the twelfth man's). */
    badgeOutline?: boolean;
    disabled?: boolean;
    /** Why a disabled action cannot be taken: "Not a bowler", "Injured". */
    reason?: string;
    onSelect?: () => void;
    divider?: boolean;
  }>;
  /** The accessible name; defaults to the title. */
  label?: string;
  /** Escape, and Tab leaving the menu, call this; the screen closes the menu, and focus returns to the control that opened it. */
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** The actions for one man in a table: a header, an icon per action, disabled actions kept with their reason. */
export declare function RowMenu(props: RowMenuProps): JSX.Element;

interface XIListProps {
  code?: string;
  name: string;
  /** In batting order; `tag` "c", "wk" or "12th". */
  players: Array<{ name: string; tag?: "c" | "wk" | "c, wk" | "12th" }>;
  style?: React.CSSProperties;
}
/** A side's eleven in batting order, with c, wk and the 12th man. */
export declare function XIList(props: XIListProps): JSX.Element;

interface ChartPanelProps {
  /** "Run rate", "Manhattan", "Fall of wickets", "Partnerships", "Bowling spells", "Pitch map", "Matchups", "Dismissals". */
  charts: string[];
  value?: string;
  onChange?: (chart: string) => void;
  /**
   * The chart itself, drawn with the panel's marks: `ln` a side's line, `area` the shading under a lone line
   * (board 19's Runs and wickets), `wkt` a wicket, `ax` the axis, `tk` its figures.
   */
  children?: React.ReactNode;
  /** Its figures, usually a DataTable. */
  figures?: React.ReactNode;
  /** The list's label and accessible name; "Charts". */
  label?: string;
  style?: React.CSSProperties;
}
/** The chart list, the chosen chart, and its figures as a table. */
export declare function ChartPanel(props: ChartPanelProps): JSX.Element;

interface SeriesChartProps {
  /** What is drawn: lines (the worm, run rate), bars (Manhattan, run rate per over), horizontalBars (partnerships, dismissals) or spans (bowling spells). Any other value draws nothing. */
  shape: "Lines" | "Bars" | "HorizontalBars" | "Spans" | "None";
  /**
   * A line, a set of bars, or (for horizontalBars) one bar of parts laid end to end. `ink` is a theme key
   * ("Accent", "Lime", "PipRun") or an index that alternates the accent and the info blue. `end` is a short label
   * placed after a line's last point ("PAK 287").
   */
  series?: ReadonlyArray<{ label: string; values: readonly number[]; ink?: number | string; end?: string }>;
  /** A line drawn over bars: the innings run rate on the run-rate chart. */
  line?: { label?: string; values: readonly number[] } | null;
  /** Wickets: a dot at (x, y). On bars a numeric `label` draws that many dots stacked up from the bar's top; `alt` draws a ring (the second side's wickets on a worm). */
  points?: ReadonlyArray<{ x: number; y: number; label?: string; alt?: boolean }>;
  /** Bowling spells on lanes: a bar from `from` to `to` on `lane`, with `wickets` dots at its end. */
  spans?: ReadonlyArray<{ lane: number; from: number; to: number; label?: string; wickets?: number }>;
  /** Names along the axis: "1–10" under bars, or a lane's or a row's name. */
  labels?: readonly string[];
  /** The extent of the across axis, for lines and spans. */
  xMax?: number;
  /** What a horizontal bar says after it, one per bar ("57* (101)"). Without it the bar says its length. */
  valueLabels?: readonly string[];
  /** The key under the drawing. Left out, two series make one entry each from their labels; `false` draws none. `alt` marks the second series' look (dashed, outlined). */
  legend?: ReadonlyArray<{ label: string; ink: string | number; dot?: boolean; stroke?: boolean; alt?: boolean }> | false;
  /** Bars drawn quiet in the run pip's grey so `highlight` (a bar's index) can stand out. */
  muted?: boolean;
  highlight?: number;
  /** A lone line's area, shaded down to the axis in the accent's subtle tint. Ignored for two lines. */
  area?: boolean;
  /** Appended to the last label on the across axis of a line ("ov"). */
  xUnit?: string;
  /** The drawing's text alternative: the chart's summary sentence. The figures table stays the way to read the numbers. */
  label?: string;
  /** Fix the drawing's width in pixels. By default it measures the column it is in. */
  width?: number;
  /** The height of lines and bars, axis labels included. 150. */
  height?: number;
  style?: React.CSSProperties;
}
/** A chart's picture, drawn at its own width so the type stays the token's size: lines, bars, horizontal bars and spans, ticks at whole values, a key with a swatch per ink. It computes no cricket. */
export declare function SeriesChart(props: SeriesChartProps): JSX.Element | null;

interface OverTimelineProps {
  lanes: Array<{ label: string; segments: Array<{ label: string; overs: number; kind?: "pace" | "spin"; selected?: boolean; sub?: string; state?: "gap" | "out" | "affected" | "done"; /** Changed by the manager on this visit: a "•" after the name. */ changed?: boolean }> }>;
  /** The first and last over on the axis. A long day reads better as two timelines, 1–45 and 46–90. */
  from?: number;
  to?: number;
  ticks?: number[];
  /** A fixed point, such as the second new ball. */
  marker?: { at: number; label: string };
  onSelect?: (lane: number, segment: number) => void;
  /** The over in play: a solid accent line. */
  now?: number;
  /** A handle on each span's right edge for dragging its length (with a keyboard Stepper beside it). */
  resizable?: boolean;
  /** A row under a lane, across the track: the selected span's editor (an EditStrip) between the ends. */
  slot?: React.ReactNode;
  /** The lane the slot opens under; the selected span's lane when unset. */
  slotLane?: number;
  labelWidth?: number;
  style?: React.CSSProperties;
}
interface OverTimelineLegendProps {
  /** The marks to explain, in order; a kind's own words unless `label` says otherwise. */
  items: Array<"pace" | "spin" | "changed" | "marker" | "field" | { kind: "pace" | "spin" | "changed" | "marker" | "field"; label?: string }>;
  /** The list's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/** Spans laid along the overs of a day, one lane per end or kind of bowling. */
export declare function OverTimeline(props: OverTimelineProps): JSX.Element;
export declare namespace OverTimeline {
  /** The timeline's key: Pace, Spin, "• changed by you", the dashed new-ball line, the selected field. */
  function Legend(props: OverTimelineLegendProps): JSX.Element;
}

interface CoinProps {
  face?: "Heads" | "Tails";
  /** Your side won the toss: the coin takes the accent. */
  won?: boolean;
  caller?: string;
  winner?: string;
  /** Toss it as the part mounts: flip and land over --duration-toss (review item 16). Off, or under prefers-reduced-motion, it is shown landed. */
  toss?: boolean;
  /** Called once the coin is down (at once when nothing moves): a screen moves focus to the first choice. */
  onLanded?: () => void;
  /** What follows the toss (the result, who called, the choice): faded in as it lands, in a polite live region. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The toss coin: tossed and landed, or shown fallen. */
export declare function Coin(props: CoinProps): JSX.Element;

interface ColumnsPanelProps {
  title?: string;
  /** A column the game cannot fill yet: `disabled` with a `reason` ("not counted yet"). */
  groups: Array<{ label: string; items: Array<{ label: string; checked?: boolean; disabled?: boolean; reason?: string }> }>;
  onToggle?: (group: number, item: number) => void;
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** Which columns a player table shows, grouped; columns not counted yet stay listed, disabled. */
export declare function ColumnsPanel(props: ColumnsPanelProps): JSX.Element;

interface PlayerPreviewProps {
  initials: string;
  name: string;
  /** "RHB · ROS · 35". */
  sub?: string;
  /** A StarRating, for the scouted level. */
  stars?: React.ReactNode;
  /** Record figures: Tests, Runs, Avg, 100s. */
  figures?: Array<{ label: string; value: string | number }>;
  /** [label, value] lines: This series, Last 5. */
  facts?: Array<[string, React.ReactNode]>;
  /** Opinion as ranges, tone 1–4 as the grade colour; `key` for the role's key attributes. */
  report?: Array<{ label: string; value: string; tone?: 1 | 2 | 3 | 4; key?: boolean }>;
  notes?: Array<{ tone: "ok" | "warn"; text: string }>;
  /** Where the opinion came from: "Analyst report · Fri 30 Oct · knowledge: good". */
  source?: string;
  actions?: React.ReactNode;
  /** Escape (from inside the card, or the screen passing the same function from the control that opened it) dismisses it. The card takes no focus when it opens. */
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** A player on hover: record, form and the analyst's opinion as ranges. */
export declare function PlayerPreview(props: PlayerPreviewProps): JSX.Element;

interface EmptyStateProps {
  /** What is true now: "No individual instructions". */
  title: string;
  /** One line on what happens because of it. */
  children?: React.ReactNode;
  /** The one action that changes it, usually a quiet Button. */
  action?: React.ReactNode;
  /** block (default): the dashed box. line: one line on the panel surface, the title, the action, then the sentence (review item 29). */
  variant?: "block" | "line";
  style?: React.CSSProperties;
}
/** An empty place: what happens now, and the action that changes it. */
export declare function EmptyState(props: EmptyStateProps): JSX.Element;

interface StatusLineProps {
  /** info: a wait the game is holding for (rain, bad light), in the info blue. */
  tone?: "ok" | "warn" | "neg" | "muted" | "info";
  /** An Icon name to use instead of the tone's own mark. */
  icon?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A state as a mark and a word in its colour, with no box. */
export declare function StatusLine(props: StatusLineProps): JSX.Element;

interface FallOfWicketsProps {
  /** The innings' runs: the runs line's length. */
  total: number;
  /** What the line's end says: "289/4". */
  totalLabel?: string;
  /** The wickets in the order they fell: "1-51", its runs on the line, who, how, the over ("14.3"). */
  falls: Array<{ score: string; runs: number; batter: string; howOut: string; over: string }>;
  /** Runs between the line's ticks; 50 by default. */
  step?: number;
  style?: React.CSSProperties;
}
/** The fall of wickets: a labelled runs line with each wicket where it fell, then a row per wicket. */
export declare function FallOfWickets(props: FallOfWicketsProps): JSX.Element;

interface FigureLineProps {
  /** `tone` inks the whole item for a figure that is a problem: a bowler over the format's limit. */
  items: Array<{ icon?: React.ReactNode | string; label: string; value: React.ReactNode; tone?: "warning" | "negative" }>;
  label?: string;
  style?: React.CSSProperties;
}
/** A quiet line of figures: icon, label, value, no boxes. */
export declare function FigureLine(props: FigureLineProps): JSX.Element;

interface MetaLineProps {
  /** The items, in reading order: strings or parts. An empty or missing item is dropped. */
  items: Array<React.ReactNode>;
  className?: string;
  style?: React.CSSProperties;
}
/** A metadata line: its items divided by thin vertical rules, never a dot. */
export declare function MetaLine(props: MetaLineProps): JSX.Element;

interface TickerProps {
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

interface SeamMarkProps {
  /** The mark's size in pixels. 24 by default. */
  size?: number;
  /** Names the work for a reader ("Advancing"); without it the mark is decoration beside words that say it. */
  label?: string;
  style?: React.CSSProperties;
}
/** The loading mark: a cricket ball turning on its seam, in place of any spinner while the game works. */
export declare function SeamMark(props: SeamMarkProps): JSX.Element;

interface TabPanelProps {
  /** The chosen tab: when it changes, the new content arrives. */
  view: string | number;
  /** The chosen tab's content. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** What sits under a row of tabs: the chosen tab's content, which fades and rises in when the tab changes. */
export declare function TabPanel(props: TabPanelProps): JSX.Element;

interface BallFeedPlayer {
  name: string;
  /** The two letters in the PlayerCard's ring: "CW". */
  initials: string;
  /** The side's code, for its ring and wash: "ENG". */
  team?: string;
  /** One line of facts: "Right arm · Fast-medium · 8-2-21-2", "Right · Opener · 43* (94)". */
  line?: React.ReactNode;
}
interface BallFeedProps {
  /**
   * Newest first. A ball; a row with `summary` closes an over ("End of over 52 · 5 runs"); an `event` is something
   * between balls (a bowling change, a field change, the new ball, a new batter, an alert); a `matchup` is a face-off
   * under the event that made it.
   */
  balls: Array<{
    id?: string; over?: string; outcome?: "dot" | "run" | "boundary" | "six" | "wicket" | "extra"; label?: string; text?: string;
    summary?: React.ReactNode;
    event?: { icon?: string; title: string; text?: string };
    matchup?: { bowler: BallFeedPlayer; batter: BallFeedPlayer; figures?: Array<{ label: string; value: React.ReactNode }>; label?: string; note?: React.ReactNode };
    /**
     * The ball's own action, an IconButton at the row's end: `label` is its accessible name and tooltip ("Replay ball
     * 12.3"), `icon` an Icon name (play unless given). A feed with any action is a grid of balls and their actions
     * rather than a listbox.
     */
    action?: { label: string; icon?: string };
  }>;
  /** The selected ball's id. */
  value?: string;
  onSelect?: (id: string) => void;
  /** Called with a ball's id when its `action` is pressed. */
  onAction?: (id: string) => void;
  style?: React.CSSProperties;
}
/** The balls of an over, each selectable for Hawk-Eye, with the events between them and a matchup's face-off. */
export declare function BallFeed(props: BallFeedProps): JSX.Element;

interface DecisionCardProps {
  /** The question: "Enforce the follow-on?" */
  title: string;
  /** The fact it turns on: "England are 213 behind." */
  children?: React.ReactNode;
  /** The answers, for the card to draw as Buttons: their words, which one the captain would give, and a tooltip. */
  answers?: { label: string; suggested?: boolean; detail?: string; onClick?: () => void }[];
  /** equal: every answer the same bordered Button, none nudged. suggested: the suggested answer is the primary Button, the others bordered (the follow-on). */
  variant?: "equal" | "suggested";
  /** Buttons of the caller's own, drawn as given; still read for a card with no `answers`. */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A question the match is waiting on: its answers equal, or the captain's suggestion leading. */
export declare function DecisionCard(props: DecisionCardProps): JSX.Element;

interface ScreenTitleProps {
  title: string;
  /** One fact under the title. */
  line?: React.ReactNode;
  /** Extra content under the line, such as a status. */
  children?: React.ReactNode;
  /** The screen's primary action: "Save tactics". */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A screen's own title, its line, and its primary action. */
export declare function ScreenTitle(props: ScreenTitleProps): JSX.Element;

interface StepperProps {
  value: number;
  onChange?: (value: number) => void;
  min?: number;
  max?: number;
  /** "ov". */
  unit?: string;
  /** The accessible name: "Length of the spell". */
  label?: string;
  style?: React.CSSProperties;
}
/** A small whole number set with − and +, keyboard included. */
export declare function Stepper(props: StepperProps): JSX.Element;

interface PerformerListProps {
  /** [name, figure]: ["Shan Masood", "94 (171)"], ["Brydon Carse", "18-3-58-4"]. */
  items: Array<[string, string]>;
  style?: React.CSSProperties;
}
/** The best of an innings as name and figure. */
export declare function PerformerList(props: PerformerListProps): JSX.Element;

interface FactListProps {
  /** `badge` takes the icon's place with the team sheet's opening-bowler mark, the ball with a small 1 or 2 (review item 29). */
  items: Array<{ icon?: React.ReactNode | string; badge?: "newBall1" | "newBall2"; label: string; value: React.ReactNode }>;
  /** stack: the label above the value (default). rail: label and value side by side, two columns (19). */
  variant?: "stack" | "rail";
  style?: React.CSSProperties;
}
/** Facts with an icon each, label above value. */
export declare function FactList(props: FactListProps): JSX.Element;

interface ScreenFrameProps {
  /** The header band (HeaderBand). */
  header?: React.ReactNode;
  /** A band under the header: the ScoreBand on match day. */
  band?: React.ReactNode;
  /** A tab row: TabBar, or the screen's own. */
  tabs?: React.ReactNode;
  /** A footer bar that stays: FooterBar or PlayFooter. */
  footer?: React.ReactNode;
  /** The body; the only part that scrolls. Usually MainRail. */
  children?: React.ReactNode;
  /** The managed side's code, for the team tint. */
  team?: string;
  /** Names the screen in the body: a new one arrives (motion direction, "Changing screen"). */
  page?: string | number;
  /** How the new screen arrives: "forward" from the right, "back" from the left (the side of the nav item it was reached from, by the header band's order), "rise" fading and lifting (into or out of a match). None draws it in place. */
  travel?: "forward" | "back" | "rise";
  /** "fast" while the match is simulated quickly: every match-day time in the frame halves (--motion-scale). */
  pace?: "fast";
  style?: React.CSSProperties;
}
/** The frame every screen sits in: header, band, tabs, a scrolling body, a footer that stays. */
export declare function ScreenFrame(props: ScreenFrameProps): JSX.Element;

interface MainRailProps {
  /** The main column. `children` is used when this is omitted. */
  main?: React.ReactNode;
  /** The rail on the right: the decision column, a side panel. */
  rail?: React.ReactNode;
  /** "decision" is 384 (the token), "narrow" 330, "none" no rail. */
  railWidth?: "decision" | "narrow" | "none";
  /** Keep to the height given and scroll each column inside itself; each is then a keyboard stop. */
  fit?: boolean;
  /** The main column's name as a scrolling region, with `fit`. */
  mainLabel?: string;
  /** The rail's name as a scrolling region, with `fit`. */
  railLabel?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A main column beside a fixed-width rail. */
export declare function MainRail(props: MainRailProps): JSX.Element;

interface ColumnsProps {
  /** 2, 3 or 4. */
  count?: number;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** Equal columns for a summary. */
export declare function Columns(props: ColumnsProps): JSX.Element;

interface ListDetailProps {
  /** The list: usually a PickList. */
  list: React.ReactNode;
  /** The detail as sections, divided by a stronger rule. */
  sections?: React.ReactNode[];
  /** The detail as one block, when there are no sections. */
  children?: React.ReactNode;
  /** 240 for plans by bowler, 200 for the fields library. A pixel number or a CSS length, so a token can be passed: "var(--list-pane-width)". */
  listWidth?: number | string;
  /** Fixes the height; each side then scrolls on its own. */
  height?: number | string;
  style?: React.CSSProperties;
}
/** A list beside the detail of the item picked in it. */
export declare function ListDetail(props: ListDetailProps): JSX.Element;

interface ActionRowProps {
  children?: React.ReactNode;
  /** Pushed to the right end. */
  actions?: React.ReactNode;
  /** Folds onto a second line rather than squeezing. */
  wrap?: boolean;
  style?: React.CSSProperties;
}
/** Content on the left, actions on the right. */
export declare function ActionRow(props: ActionRowProps): JSX.Element;

export interface TextProps {
  /** The size, face, weight and line. display, headline, name, mini-title, figure and score are the display face (Barlow Condensed 700); the rest are Inter. label is uppercase and tracked. headline (38px) is the one story a screen leads with; name (20px) a title in the name face. */
  role?: "display" | "headline" | "name" | "title" | "heading" | "mini-title" | "body" | "small" | "caption" | "note" | "label" | "micro" | "figure" | "score";
  /** The colour. Defaults to the role's usual tone: caption and small secondary; note, label and micro muted; the rest primary. */
  tone?: "primary" | "secondary" | "muted" | "accent" | "positive" | "warning" | "negative";
  /** The earlier five styles, still read when no role is given: eyebrow, caption, note, secondary, muted. */
  kind?: "eyebrow" | "caption" | "note" | "secondary" | "muted";
  /** The element: span by default; "p", "div" or a heading for a block. */
  as?: string;
  /** A <b> inside is the role's emphasis: 600, with tabular lining figures. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** Every piece of type, as one of fourteen roles in one of seven tones. */
export declare function Text(props: TextProps): JSX.Element;

interface PlayerNameProps {
  name: string;
  /** A second line: "LHB · Test avg 41.20". */
  sub?: React.ReactNode;
  /** His place in the batting order. */
  order?: number | string;
  /** Out of the XI or out of the match: number and name go muted. */
  out?: boolean;
  /** A role icon name: "role-opener", "role-seam", ... */
  role?: string;
  /** Badges after the name, in order. */
  badges?: Array<"captain" | "viceCaptain" | "keeper" | "standInKeeper" | "newBall1" | "newBall2" | "twelfth">;
  /** The mint on-strike dot after the name. */
  onStrike?: boolean;
  style?: React.CSSProperties;
}
/** A player's name with his order, role icon, badges and the on-strike dot. */
export declare function PlayerName(props: PlayerNameProps): JSX.Element;

interface PlanSourceProps {
  /** own: set for this man. team: follows the team plan. captain: the captain's call. */
  from?: "own" | "team" | "captain";
  /** The word to show instead of Custom / Team plan / Captain. */
  word?: string;
  /** The value: "Fourth stump, good length", or an AimGrid. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A setting and where it came from; grey when it follows the team. */
export declare function PlanSource(props: PlanSourceProps): JSX.Element;

interface AimGridProps {
  /** [column, row], as AimPitch's `selected`: column 0 wide outside off, 1 outside off, 2 fourth stump, 3 stumps, 4 leg side; row 0 full toss, 1 yorker, 2 full, 3 good length, 4 back of a length, 5 short. */
  cell?: [number, number];
  /** The card size rather than the table-cell size. */
  big?: boolean;
  /** Greyed: the plan follows the team. */
  dim?: boolean;
  /** The accessible name; defaults to the cell in words. */
  label?: string;
  style?: React.CSSProperties;
}
/** Where a plan aims, at table size: AimPitch's five lines by six lengths. */
export declare function AimGrid(props: AimGridProps): JSX.Element;

interface MatchupGridProps {
  /** `role` is a role-* Icon name led before the name; `roleName` its words ("Swing bowler"), for a screen reader. */
  bowlers: Array<{ id: string; name: string; role?: string; roleName?: string }>;
  batters: Array<{ id: string; name: string }>;
  /** Keyed "bowlerId:batterId". `own` when the manager set this pairing. */
  cells?: Record<string, { label: string; own?: boolean }>;
  /** The picked pairing, "bowlerId:batterId": a fill, never a ring. */
  selected?: string;
  onSelect?: (key: string) => void;
  /** The head over the bowlers' column ("Bowler"); empty draws none. */
  corner?: string;
  style?: React.CSSProperties;
}
/** Bowlers by batters: each pairing's plan, set ones in text colour. */
export declare function MatchupGrid(props: MatchupGridProps): JSX.Element;

interface MoraleDialProps {
  /** Morale out of 100, divided by 100: 0 low, 1 high. */
  value?: number;
  /** One of five, fixed: Buoyant, Content, Settled, Unsettled, Unhappy. Always give one. */
  word?: string;
  label?: string;
  style?: React.CSSProperties;
}
/** Morale as a needle on a half dial, with its word. */
export declare function MoraleDial(props: MoraleDialProps): JSX.Element;

interface MomentTimelineProps {
  /** One column per day or session, in order. */
  columns: Array<{ label: string; events: Array<{ icon?: string; text: React.ReactNode }> }>;
  style?: React.CSSProperties;
}
/** A match's key moments across its days. */
export declare function MomentTimeline(props: MomentTimelineProps): JSX.Element;

interface TileProps {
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

interface BannerProps {
  /** accent: a change in progress. neutral: a passing fact. warning: a state to act on before a known moment (the board's final warning). */
  tone?: "accent" | "neutral" | "warning";
  icon?: string;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** One action, on the right. */
  action?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A line about the state a screen is in, with one action. */
export declare function Banner(props: BannerProps): JSX.Element;

interface RuleSentenceProps {
  /** Words and inline Selects, in reading order. */
  children: React.ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  style?: React.CSSProperties;
}
/** A rule as a sentence with its choices inside it. */
export declare function RuleSentence(props: RuleSentenceProps): JSX.Element;

interface PhaseRowProps {
  /** "New ball", "Old ball", "Last hour". */
  phase: React.ReactNode;
  /** "Overs 1–15". */
  sub?: React.ReactNode;
  /** The phase in play now: a fill, and the word NOW under its overs. */
  now?: boolean;
  /** The controls: usually two ApproachSliders, pace and spin. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** One phase of a plan, adjusted in place. */
export declare function PhaseRow(props: PhaseRowProps): JSX.Element;

interface EditStripProps {
  /** What is being edited: "Shaheen Shah Afridi". */
  title: React.ReactNode;
  sub?: React.ReactNode;
  /** What it was before the edit, for a change to the whole thing: "was 7 overs". */
  was?: React.ReactNode;
  /** Leads the head: an Icon name (the bowler's role icon, "role-left-arm-spin") or a node. */
  icon?: React.ReactNode | string;
  /** The icon's words for a screen reader: "Left-arm orthodox spinner". */
  iconLabel?: string;
  /** Labelled controls in a row; a control's `was` sits beside its label: "Length was 8". */
  controls?: Array<{ label: React.ReactNode; control: React.ReactNode; was?: React.ReactNode }>;
  /** What the change does: "His day · 19 overs". */
  outcome?: Array<{ label: React.ReactNode; value: React.ReactNode }>;
  /** Done, Remove: on the head's right. */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** An in-place editor strip: what, its controls, what the change does. */
export declare function EditStrip(props: EditStripProps): JSX.Element;

interface OptionRowProps {
  /** The choice: usually a PlayerName. */
  title: React.ReactNode;
  /** "Fresh · 3 overs since his last spell". */
  sub?: React.ReactNode;
  /** A figure: "2-0-9-0". */
  figure?: React.ReactNode;
  /** A word or a StatusLine on the right: "At his limit". */
  aside?: React.ReactNode;
  selected?: boolean;
  disabled?: boolean;
  /** One option of a radio group (an NOC's answers): role="radio", aria-checked, a radio mark before the title, `sub` its description. The group and its one tab stop are the screen's. */
  radio?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** A choice with a line of evidence beside it. */
export declare function OptionRow(props: OptionRowProps): JSX.Element;

interface ObjectiveRowProps {
  /** The importance, U1's three words: "Required" (warm, triangle), "Expected" (info, diamond), "Hoped for" (plain). */
  importance: "Required" | "Expected" | "Hoped for" | string;
  /** Overrides the importance's Tag tone. */
  tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info";
  /** Overrides the importance's Tag mark. */
  mark?: "dot" | "none" | "square" | "triangle" | "diamond" | "star";
  /** What the board asks: "Win the home series". */
  text: string;
  /** Where it is judged: "v England · 3 Tests", "T20 World Cup 2027". */
  where?: string;
  /** Its status, a closed set; omitted on an offer, which is not judged yet. */
  status?: "To come" | "On course" | "In doubt" | "Met" | "Missed" | "Void";
  /** The one fact the status turns on: "1–1 with one Test to play", "From 4 Jun", "The series was cancelled on 2 Aug". */
  fact?: string;
  /** The element: "li" (default, inside a ul.cm-objectives) or "div" (then role="listitem"). */
  as?: "li" | "div";
  style?: React.CSSProperties;
}
/** One of the board's objectives: importance, what and where, and its status as a shape, a word and a fact. */
export declare function ObjectiveRow(props: ObjectiveRowProps): JSX.Element;

interface BarListProps {
  items: Array<{ label: React.ReactNode; value: number; max?: number; tone?: "run" | "neg"; display?: React.ReactNode }>;
  /** The common scale; defaults to the largest. */
  max?: number;
  style?: React.CSSProperties;
}
/** Labelled horizontal bars, each with its figure printed. */
export declare function BarList(props: BarListProps): JSX.Element;

interface HeatGridProps {
  columns: React.ReactNode[];
  /** Each cell: its printed value, a level 0–3, and a flag (a reason, drawn as a red ring). */
  rows: Array<{ label: React.ReactNode; cells: Array<{ value: React.ReactNode; level?: 0 | 1 | 2 | 3; flag?: string }> }>;
  style?: React.CSSProperties;
}
/** A small table shaded by level, every figure printed. */
export declare function HeatGrid(props: HeatGridProps): JSX.Element;

interface ModalRow {
  /** An Icon name at the row's start: "medal" for the player of the match, "trophy" for a series. */
  icon?: string;
  /** Set over the value as the Text atom's label: "Player of the match". */
  label?: React.ReactNode;
  /** The row's fact, in 600: "Brydon Carse", "England lead 2-0". */
  value: React.ReactNode;
  /** At the row's end: his figures, or a note ("1 Test to play"). */
  aside?: React.ReactNode;
  /** The aside is a figure: 600 and tabular. Otherwise it is a secondary note. */
  figure?: boolean;
  /** A line under the value. */
  sub?: React.ReactNode;
}
interface ModalScore {
  /** The side's code, drawn as its Roundel: "PAK". */
  code?: string;
  /** The score: "156/4". */
  value: React.ReactNode;
  /** "47.6 ov". */
  overs?: React.ReactNode;
  /** The lead or the target: "Trail by 89". */
  note?: React.ReactNode;
}
interface ModalBand {
  /** The kind of moment, as a word: "Wicket", "Dropped", "Hundred", "Lunch", "Stumps", "Innings closed". */
  kind: string;
  /** The wash and the word's ink: a wicket negative, a drop warning, a milestone accent, an interval or an innings closed info. */
  tone: "negative" | "warning" | "accent" | "info";
  /** The match state, right of the word: "2nd session", "Day 2"; "2nd innings", "Powerplay". Divided by thin strong rules. */
  state?: string[];
  /** The day, after the state, when it is given apart from it: "Day 2". */
  day?: string;
  /** The time of day, after the clock Icon: "17:22". */
  time?: string;
}
interface ModalProps {
  /** Above the head, as the Text atom's label: "Result". */
  eyebrow?: React.ReactNode;
  /** A side's code, drawn as the large Roundel before the title: the winner. */
  roundel?: string;
  /** The outcome: "England won by four wickets". */
  title: React.ReactNode;
  /** The line under it: "With 26 overs left on day four"; "Next in: Joe Root". */
  sub?: React.ReactNode;
  /** The score in the head, right of the title behind a rule, in the score band's type. Every moment card and question carries it. */
  score?: ModalScore;
  /** A moment card's event band above the head (review item 18): the kind as a word in its tone, the match state and the time. */
  band?: ModalBand;
  /** The title at the card-title size, smaller than a result's headline: every moment card. */
  compact?: boolean;
  /** The result's rows only. A moment card or a question has none: its body is `children`. */
  rows?: ModalRow[];
  children?: React.ReactNode;
  /** The foot: Close. */
  actions?: React.ReactNode;
  /** Clicking the scrim or Escape. */
  onClose?: () => void;
  width?: number;
  /** The result's three beats: the winner line, then the margin, then the rows, each fading and lifting in turn. A click or a key shows all three at once. */
  beats?: boolean;
  /** A rare career moment (a trophy, a job offer, being sacked): the panel lifts, the headline lands, the detail and the actions follow, about --duration-ceremony in all. A click or a key shows it all at once. */
  ceremony?: boolean;
  style?: React.CSSProperties;
}
/** A centred panel over a scrim, for an outcome the manager must see or a question play waits on. */
export declare function Modal(props: ModalProps): JSX.Element;

interface PlanLayersProps {
  /** The layers, in order of precedence, lowest first: Team plan, Bowler's plan, Batter-specific. */
  layers?: Array<{ key: string; label: React.ReactNode }>;
  /** One row per setting: each layer's cell (win, lost, none; the editing layer's editor) and the result. */
  rows?: Array<{
    key: string;
    label: React.ReactNode;
    cells?: Record<string, { value?: React.ReactNode; state?: "win" | "lost" | "none"; editor?: React.ReactNode }>;
    result: React.ReactNode;
  }>;
  /** The layer being edited: its cells are raised between accent edges and hold boxed Selects; its head stays muted. */
  editing?: string;
  resultLabel?: React.ReactNode;
  label?: string;
  style?: React.CSSProperties;
}
/** The layers a plan is made of, one column each, and the result column: where each setting comes from. */
export declare function PlanLayers(props: PlanLayersProps): JSX.Element;

interface PopoverProps {
  title: React.ReactNode;
  onClose?: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}
/** A titled panel that opens over the screen from its control. */
export declare function Popover(props: PopoverProps): JSX.Element;

interface HawkEyeProps {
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

export interface CareerCardProps {
  /** The side's code: its roundel and the wash's colour. */
  team?: string;
  /** The side. */
  name: string;
  /** The manager, the post, the season. */
  sub?: string;
  /** Where the career stands: a FactRow. */
  facts?: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  /** When it was saved: "Autosaved Mon 2 Nov, 21:40". */
  saved?: string;
  /** The primary action, a large primary Button with the right arrow: Continue. */
  action?: { label: string; onClick?: () => void };
  style?: React.CSSProperties;
}
/** A career as the front door and Load game show it: the side's wash, roundel, where it stands, and Continue. */
export declare function CareerCard(props: CareerCardProps): JSX.Element;

export interface JobOfferProps {
  /** The side's code. Omitted before a side is chosen: the offer is then headed by `label`. */
  team?: string;
  name?: string;
  /** The post and its start: "Head coach, all formats · from 1 Jun 2026". */
  post?: string;
  /** The side's band: Powerhouse, Contender, Rebuild, Minnow. */
  band?: { label: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string };
  /** The board's words, and who says them. */
  quote?: string;
  cite?: string;
  facts?: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  /** Facts not chosen yet, each with the step that fills it. */
  pending?: Array<{ label: string; text: string }>;
  /** Each format: strength 0 to 1 (StarRating) and the side's world ranking. */
  strength?: Array<{ format: string; value: number; rank: string }>;
  /** The board's expectations. */
  objectives?: Array<{ importance: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string; text: string; where?: string }>;
  /** A line under the objectives. */
  note?: string;
  /** The region's name and the heading before a side is chosen. Default "Job offer". */
  label?: string;
  /** Review's form: objectives and strength side by side. */
  wide?: boolean;
  style?: React.CSSProperties;
}
/** The board's offer during career setup: the side, the board's words, strength and expectations. */
export declare function JobOffer(props: JobOfferProps): JSX.Element;

export interface BrandMarkProps {
  /** Pixels. 64 and up it is stitched; below, the ridge alone. Default 28, the band's. */
  size?: number;
  /** Its name when it stands alone; omitted, it is decoration beside the name. */
  label?: string;
  style?: React.CSSProperties;
}
/** The brand's mark: the ball and its seam, in the accent. An atom; never in a tile. */
export declare function BrandMark(props: BrandMarkProps): JSX.Element;

interface WordmarkProps {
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

export interface FeedRowProps {
  /** What it is, in the chronicler's or the sender's words: "Naseem Shah is out until Mon 22 Jun". */
  title: string;
  /** Who it comes from (an inbox item: Medical, Selectors, Match day), or in News the kind in words (Result, Hundred). */
  sender?: string;
  /** The sender's Icon name: medic, users, ball, trophy, bat, cal, clip, contract, scope, mic, chat, whistle, dumb, user. */
  icon?: string;
  /** When, in the world's dates: "Now", "Sat", "20 May". */
  when?: string;
  /** blocks (a decision on its deadline day: the warm wash, Tag Blocks with a triangle), decision (Tag Decision), unread, read (the double tick), done (Tag Done), closed (Tag Closed). */
  state?: "blocks" | "decision" | "unread" | "read" | "done" | "closed";
  /** done and closed: what was decided and when, or why it closed. */
  line?: string;
  /** News's one-line form: dot, date, icon, sentence, kind. */
  compact?: boolean;
  selected?: boolean;
  /** A row in a listbox: role option and aria-selected (the inbox). */
  option?: boolean;
  onClick?: () => void;
  /** Overrides the accessible name (sender, title, when, the state in words). */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** One line of the feed: an inbox item on the Hub's Overview and Inbox, and a line of the world's record in News. */
export declare function FeedRow(props: FeedRowProps): JSX.Element;

export interface CalendarGridDay {
  /** The number as shown: "4", or "1 Jun" on the first of a month. */
  day: string;
  /** The day's accessible name: its date and its items in words ("Thursday 4 June, 1st Test, day 1"). */
  label?: string;
  /** In the month either side: faded. */
  other?: boolean;
  /** The world's today: an accent ring and "today" in words. */
  today?: boolean;
  /** The day chosen: the key fill. */
  selected?: boolean;
  /** match (accent, ball), deadline (warning, alert), minor (neutral, ball: the A side's), training (neutral, dumb: "Nets · 2", "Light"), recovery (neutral, bed), press (neutral, mic: a press conference's day); each a pill Tag with its Icon and word. */
  events?: Array<{ kind: "match" | "deadline" | "minor" | "training" | "recovery" | "press"; label: string; icon?: string }>;
}
export interface CalendarGridProps {
  /** Whole weeks from Monday: 14 days for the fortnight, 35 or 42 for a month. */
  days?: CalendarGridDay[];
  /** The grid's name: "June 2026". */
  label?: string;
  weekdays?: string[];
  onSelect?: (day: CalendarGridDay, index: number) => void;
  style?: React.CSSProperties;
}
/** The manager's diary as a grid of days: his matches, his deadlines, his side's training days and his press conferences, a month, a fortnight or a week. */
export declare function CalendarGrid(props: CalendarGridProps): JSX.Element;

export interface BracketSide {
  /** A known side: its code (the Roundel) and its name. */
  code?: string;
  name?: string;
  /** A side not yet known: the rule that will fill the slot, "Winner of Group A". Never "TBD". */
  rule?: string;
  /** The managed side: the You Tag. */
  you?: boolean;
  /** Won the tie: the name at 600 and a tick, and "won" in the tie's name. */
  won?: boolean;
  /** Lost the tie: the name in the secondary ink. */
  lost?: boolean;
}
export interface BracketTie {
  /** "Semi-final 1", "Final". */
  name: string;
  /** "Wed 4 Mar". */
  date?: string;
  /** The two sides, known or by their rule. */
  sides: [BracketSide, BracketSide];
  /** How it was settled, in words: "South Africa won by 5 wickets", "Tied; South Africa won the super over". None: "to be played". */
  result?: string;
  /** Played: the tie is the Button atom's row and opens its match. */
  played?: boolean;
  /** The tie last opened: the row's selection. */
  selected?: boolean;
  onOpen?: () => void;
  /** The tie's accessible name; composed from its parts when omitted. */
  label?: string;
}
export interface BracketProps {
  /** Left to right: "Quarter-finals", "Semi-finals", "Final". Each round has half the ties of the one before. */
  rounds?: Array<{ name: string; /** On the round's line: "Wed 4 – Thu 5 Mar". */ note?: string; ties: BracketTie[] }>;
  /** The list's name: "T20 World Cup 2026, knockout". */
  label?: string;
  /** Called with a played tie when it is pressed, if the tie has no onOpen of its own. */
  onOpen?: (tie: BracketTie) => void;
  style?: React.CSSProperties;
}
/** A knockout drawn as its shape: rounds left to right, each tie its sides, date and result, a side not yet known named by its rule. */
export declare function Bracket(props: BracketProps): JSX.Element;

export interface SearchResultsItem {
  /** The row's id: the field's aria-activedescendant names it while it is highlighted. */
  id?: string;
  /** The name as the row shows it. */
  name?: string;
  /** A player: his role glyph (an Icon role name, "role-batter"); the row is then PlayerName over his line. */
  role?: string;
  /** A side: its code, drawn as the small Roundel before the name. */
  code?: string;
  /** A competition or a venue: an Icon name ("trophy", "conditions"). */
  icon?: string;
  /** The line under the name that tells it apart: "Pakistan · Seam bowler · born 1999 · 9 Tests · Cricsheet 27c5715d". */
  line?: string;
  /** Tags after the name: "Same name" (info), "Retired" (neutral). A string is a neutral Tag. */
  tags?: Array<string | { text: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string }>;
  /** The kind, on the right: "Player", "Side", "Competition", "Venue". */
  meta?: string;
  /** The highlighted row: the row's selection and aria-selected. */
  selected?: boolean;
  /** A row past the list: "93 more not shown. Narrow with Country or Role.", "All 143 players". */
  more?: string;
  /** The accessible name, when the row's own words would be misread (an identifier read character by character). */
  label?: string;
  onOpen?: () => void;
}
export interface SearchResultsGroup {
  /** "Players", "Sides", "Recent, this sitting", "Every nation", "Closest names". */
  name: string;
  /** Shown after the name: "Players · 3". */
  count?: number | string;
  /** After the count: "showing 50". */
  note?: string;
  items?: SearchResultsItem[];
  /** Compact rows laid across: Every nation in three. */
  columns?: number;
  /** What an empty group says. Default "None". */
  none?: string;
}
export interface SearchResultsProps {
  /** The head's title, as Popover's head draws it (U0-BUILD-1). Default "Search". No close: the open field's is the one. */
  title?: React.ReactNode;
  kinds?: string[];
  /** The kind chosen: All, Players, Sides, Competitions, Venues. */
  kind?: string;
  onKind?: (kind: string) => void;
  /** What narrows a kind, after it in the head: Country and Role Selects under Players. */
  filters?: React.ReactNode;
  /** In a fixed order: Players, Sides, Competitions, Venues. */
  groups?: SearchResultsGroup[];
  /** Nothing matched: an EmptyState above the groups that are the way on. */
  empty?: { title: string; line?: string };
  /** One line of keys. */
  foot?: string;
  /** The listbox's id, which the field's aria-controls names. Default "search-results". */
  id?: string;
  /** The highlighted row by id, beside any item's own `selected`: the header band passes it when it holds the highlight. A row with no `id` gets one from its place. */
  activeId?: string;
  label?: string;
  /** Called with an item when its row is pressed, if the item has no onOpen of its own. */
  onOpen?: (item: SearchResultsItem) => void;
  style?: React.CSSProperties;
}
/** What the band's search finds: the kind, the results grouped by kind in a fixed order, each row telling what it is apart, and the keys. */
export declare function SearchResults(props: SearchResultsProps): JSX.Element;

interface PitchReading {
  /** A condition Icon: "seam", "turn", "bounce", "cracks", "swing"; in a forecast "sun", "part-cloud", "cloud", "rain". */
  icon: string;
  /** The trait or the day: "Turn", "Day 1", "Days 2–3". */
  label: string;
  /** A hedged sentence, its verb the confidence: "Turn should grow from day three"; a day: "Cloudy · humid · 27°". */
  text: string;
}
interface PitchReportProps {
  /** The card's title: "Pitch report" (the team sheet), "This strip", "The hosts' strip". */
  title?: string;
  /** What the reading is: "Estimate", "Expected", "Morning reading". A word in the note ink in the head. */
  basis?: string;
  /** The two strongest traits: "Firm, with little grass". */
  headline?: string;
  /** Up to four traits, each an icon, a name and a hedged sentence. */
  traits?: PitchReading[];
  /** The day's forecast by day, under a rule headed "Forecast" (the team sheet, on match day). */
  forecast?: PitchReading[];
  /** One footnote: where, or what the reading is ("National Stadium, Karachi · square 64 m · straight 72 m"). */
  note?: string;
  style?: React.CSSProperties;
}
/** The reading of a strip: its basis, headline, traits in hedged words, an optional forecast and a note. */
export declare function PitchReport(props: PitchReportProps): JSX.Element;

interface QuoteProps {
  /** The words alone; the part adds the quotation marks. */
  children?: React.ReactNode;
  /** Who said them: required, "Nadia Farooqi", "You, to Asif Mirza", "Shan Masood". */
  by: string;
  /** Where or as what: "The Daily Crease", "broadcaster". */
  source?: string;
  /** When: "Mon 8 Jun". */
  when?: string;
  /** The verb the reader hears before the words: "asks", "wrote", "said". Default "says". */
  says?: string;
  /** lead (a report's headline leading a card: the name role), body (a question: the default) or small (a line quoted in a table, a KeyValues or a list). */
  size?: "lead" | "body" | "small";
  style?: React.CSSProperties;
}
/** Somebody else's words in quotation marks, set as a quotation, attributed under them: never the game's own voice. */
export declare function Quote(props: QuoteProps): JSX.Element;

interface RankMoveProps {
  /** Places moved since the last reading: above zero up, below zero down, zero no change. */
  by?: number;
  /** New to the table (with no `by`): the word "New". */
  fresh?: boolean;
  /** A place at the start, in words: "4th". With `to`, the from-to form. */
  from?: string;
  /** A place at the end, in words: "3rd". */
  to?: string;
  /** The accessible name; defaults to "up 2", "down 1", "no change", "new" or "from 4th to 3rd". */
  label?: string;
  style?: React.CSSProperties;
}
/** How a position moved: a chevron and the places, or a place to a place. Never colour alone, and no colour of its own. */
export declare function RankMove(props: RankMoveProps): JSX.Element;

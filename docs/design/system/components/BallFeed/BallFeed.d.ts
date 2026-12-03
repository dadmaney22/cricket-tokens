export interface BallFeedPlayer {
  name: string;
  /** The two letters in the PlayerCard's ring: "CW". */
  initials: string;
  /** The side's code, for its ring and wash: "ENG". */
  team?: string;
  /** One line of facts: "Right arm · Fast-medium · 8-2-21-2", "Right · Opener · 43* (94)". */
  line?: React.ReactNode;
}
export interface BallFeedProps {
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

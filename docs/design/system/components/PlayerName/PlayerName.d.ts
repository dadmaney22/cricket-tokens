export interface PlayerNameProps {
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

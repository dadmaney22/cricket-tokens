export interface MatchupGridProps {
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

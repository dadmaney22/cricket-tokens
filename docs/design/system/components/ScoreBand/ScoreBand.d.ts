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

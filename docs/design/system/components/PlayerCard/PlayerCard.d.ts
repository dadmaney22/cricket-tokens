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
  /** His role icon after the name ("role-batter"). */
  role?: string;
  /** The C badge after the name. */
  captain?: boolean;
  /** His ability as the StarRating, 0 to 1, on the name's line. */
  stars?: number;
  /** The figure group in place of the one figure: each a label over a display figure ("Runs" 94). */
  figures?: Array<{ label: string; value: string }>;
}
/** A player card for the match-day side rail: photo ring, name, tags, one big figure, then content. */
export declare function PlayerCard(props: PlayerCardProps): JSX.Element;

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

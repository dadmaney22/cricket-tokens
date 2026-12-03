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

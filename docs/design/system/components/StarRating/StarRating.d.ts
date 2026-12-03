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

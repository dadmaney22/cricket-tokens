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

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

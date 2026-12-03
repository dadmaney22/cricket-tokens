export interface LinkProps {
  /** default is the accent, a small destination ("See all"); on-name is a player's name that opens his profile, in its line's own type. */
  variant?: "default" | "on-name";
  /** With href it is an anchor; without, a button. */
  href?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  className?: string;
  style?: React.CSSProperties;
}
/** Text that goes somewhere: a small destination, or a player's name that opens his profile. */
export declare function Link(props: LinkProps): JSX.Element;

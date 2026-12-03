export interface MainRailProps {
  /** The main column. `children` is used when this is omitted. */
  main?: React.ReactNode;
  /** The rail on the right: the decision column, a side panel. */
  rail?: React.ReactNode;
  /** "decision" is 384 (the token), "narrow" 330, "none" no rail. */
  railWidth?: "decision" | "narrow" | "none";
  /** Keep to the height given and scroll each column inside itself; each is then a keyboard stop. */
  fit?: boolean;
  /** The main column's name as a scrolling region, with `fit`. */
  mainLabel?: string;
  /** The rail's name as a scrolling region, with `fit`. */
  railLabel?: string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A main column beside a fixed-width rail. */
export declare function MainRail(props: MainRailProps): JSX.Element;

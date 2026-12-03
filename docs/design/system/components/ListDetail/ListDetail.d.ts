export interface ListDetailProps {
  /** The list: usually a PickList. */
  list: React.ReactNode;
  /** The detail as sections, divided by a stronger rule. */
  sections?: React.ReactNode[];
  /** The detail as one block, when there are no sections. */
  children?: React.ReactNode;
  /** 240 for plans by bowler, 200 for the fields library. A pixel number or a CSS length, so a token can be passed: "var(--list-pane-width)". */
  listWidth?: number | string;
  /** Fixes the height; each side then scrolls on its own. */
  height?: number | string;
  style?: React.CSSProperties;
}
/** A list beside the detail of the item picked in it. */
export declare function ListDetail(props: ListDetailProps): JSX.Element;

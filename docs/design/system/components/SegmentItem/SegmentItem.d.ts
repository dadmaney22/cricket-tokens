export interface SegmentItemProps {
  /** The text, or an icon item's accessible name and tooltip. */
  label: string;
  /** An Icon name: an icon item. */
  icon?: string;
  /** text or icon (from whether an icon is given) for a segmented choice; tab for an area's tab row (the display face), page for a page's own tabs (the body face). A selected tab is an accent rule under it, with the ink and weight. area is an area of the game in the header band's nav (Barlow Condensed 700 at the nav size), the current one in the accent. */
  kind?: "text" | "icon" | "tab" | "page" | "area";
  selected?: boolean;
  /** A tab in a bound list (role="tablist" around it, which owns the one selection and the arrow keys): role="tab" with aria-selected. Drawn exactly as its kind. */
  option?: boolean;
  /** A tab's content when it carries more than its label: a roundel, a count. */
  children?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  /** Greyed with a reason (P3): the disabled opacity, STILL focusable (aria-disabled, not disabled), the reason its tooltip and the end of its name. Pressing it does nothing. */
  reason?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** One answer in a one-of-several choice: a segment, as text or an icon, or a tab. */
export declare function SegmentItem(props: SegmentItemProps): JSX.Element;

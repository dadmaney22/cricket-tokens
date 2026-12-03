export interface BreadcrumbProps {
  /** The path taken to this screen, oldest first. The last entry is the current screen and is not a link; every other is a link back to the screen it names (`value`, or its label). */
  trail?: Array<string | { label: string; value?: string }>;
  /** Called with a crumb's value (or label) when it is pressed. */
  onNavigate?: (value: string) => void;
  /** Past this many crumbs (default 4) the middle ones fold into an ellipsis link that shows the whole trail in place. */
  max?: number;
  style?: React.CSSProperties;
}
/** The path taken to a detail screen, so the band never claims you are on the screen underneath. */
export declare function Breadcrumb(props: BreadcrumbProps): JSX.Element;

export interface CareerCardProps {
  /** The side's code: its roundel and the wash's colour. */
  team?: string;
  /** The side. */
  name: string;
  /** The manager, the post, the season. */
  sub?: string;
  /** Where the career stands: a FactRow. */
  facts?: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  /** When it was saved: "Autosaved Mon 2 Nov, 21:40". */
  saved?: string;
  /** The primary action, a large primary Button with the right arrow: Continue. */
  action?: { label: string; onClick?: () => void };
  style?: React.CSSProperties;
}
/** A career as the front door and Load game show it: the side's wash, roundel, where it stands, and Continue. */
export declare function CareerCard(props: CareerCardProps): JSX.Element;

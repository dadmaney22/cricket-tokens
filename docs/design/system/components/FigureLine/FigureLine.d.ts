export interface FigureLineProps {
  /** `tone` inks the whole item for a figure that is a problem: a bowler over the format's limit. */
  items: Array<{ icon?: React.ReactNode | string; label: string; value: React.ReactNode; tone?: "warning" | "negative" }>;
  label?: string;
  style?: React.CSSProperties;
}
/** A quiet line of figures: icon, label, value, no boxes. */
export declare function FigureLine(props: FigureLineProps): JSX.Element;

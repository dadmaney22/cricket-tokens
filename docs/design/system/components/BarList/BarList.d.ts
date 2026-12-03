export interface BarListProps {
  items: Array<{ label: React.ReactNode; value: number; max?: number; tone?: "run" | "neg"; display?: React.ReactNode }>;
  /** The common scale; defaults to the largest. */
  max?: number;
  style?: React.CSSProperties;
}
/** Labelled horizontal bars, each with its figure printed. */
export declare function BarList(props: BarListProps): JSX.Element;

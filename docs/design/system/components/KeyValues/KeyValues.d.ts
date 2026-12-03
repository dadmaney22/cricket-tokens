export interface KeyValuesProps {
  items?: Array<{ key: string; value: React.ReactNode }>;
  style?: React.CSSProperties;
  /** Tints row icons: "accent" (the pitch), "info" (the weather). */
  tone?: "accent" | "info";
  /** Values beside their labels rather than right-aligned. */
  align?: "left" | "right";
}
/** A key and a value in a column, values right-aligned on tabular figures so the stack reads down the right edge. */
export declare function KeyValues(props: KeyValuesProps): JSX.Element;

export interface AttributeRowProps {
  label: string;
  /** A graded number 1 to 20, for technical and physical attributes. */
  value?: number;
  /** A range [low, high], for mental and hidden attributes. */
  range?: [number, number];
  /** An attribute this role leans on: mint tint and a 3px mint left edge. */
  isKey?: boolean;
  /** A small triangle for a recent rise. */
  up?: boolean;
  style?: React.CSSProperties;
}
/** One attribute: a graded number in a dark box, or a range for what scouts only know to a band. */
export declare function AttributeRow(props: AttributeRowProps): JSX.Element;

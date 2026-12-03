export interface GradeMarkProps {
  /** 1 to 4, or high, mid, low, poor. None (or "none") is the plain figure. */
  grade?: 1 | 2 | 3 | 4 | "high" | "mid" | "low" | "poor" | "none";
  /** pill: the number on a solid grade fill. figure: the number in the grade's colour, for a dense table. */
  variant?: "pill" | "figure";
  /** The figure; children work too. */
  value?: React.ReactNode;
  /** A minimum width for a column of pills. */
  width?: number | string;
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A number whose grade is part of its meaning, as a solid pill or a coloured figure. Absorbs GradePill and GradedFigure. */
export declare function GradeMark(props: GradeMarkProps): JSX.Element;

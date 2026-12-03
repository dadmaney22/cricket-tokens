export interface MeterProps {
  /** 0 to 1. */
  value?: number;
  band?: "accent" | "positive" | "warning" | "negative";
  label?: string;
  figure?: string | number;
  /** ruled (default): one row, label, a flat 6px bar, the figure at the right. figure: the figure large over its label over a 2px hairline. */
  variant?: "ruled" | "figure";
  width?: number | string;
  style?: React.CSSProperties;
}
/** A proportion, small enough for a table cell: stamina, a pitch reading, a conditions gauge. */
export declare function Meter(props: MeterProps): JSX.Element;

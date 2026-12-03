export interface FactListProps {
  /** `badge` takes the icon's place with the team sheet's opening-bowler mark, the ball with a small 1 or 2 (review item 29). */
  items: Array<{ icon?: React.ReactNode | string; badge?: "newBall1" | "newBall2"; label: string; value: React.ReactNode }>;
  /** stack: the label above the value (default). rail: label and value side by side, two columns (19). */
  variant?: "stack" | "rail";
  style?: React.CSSProperties;
}
/** Facts with an icon each, label above value. */
export declare function FactList(props: FactListProps): JSX.Element;

export interface BannerProps {
  /** accent: a change in progress. neutral: a passing fact. warning: a state to act on before a known moment (the board's final warning). */
  tone?: "accent" | "neutral" | "warning";
  icon?: string;
  title?: React.ReactNode;
  children?: React.ReactNode;
  /** One action, on the right. */
  action?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A line about the state a screen is in, with one action. */
export declare function Banner(props: BannerProps): JSX.Element;

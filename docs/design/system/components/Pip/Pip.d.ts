export interface PipProps {
  /** dot, run, boundary and wicket; extra and pending are the timelines' two more. */
  outcome?: "dot" | "run" | "boundary" | "wicket" | "extra" | "pending";
  /** 24px, for a ball-feed row. */
  small?: boolean;
  children?: React.ReactNode;
  title?: string;
  /** The composing part's hook (the over's newest pip arriving); never a look of its own. */
  className?: string;
  style?: React.CSSProperties;
}
/** One delivery as a circle, the figure inside saying what happened. */
export declare function Pip(props: PipProps): JSX.Element;

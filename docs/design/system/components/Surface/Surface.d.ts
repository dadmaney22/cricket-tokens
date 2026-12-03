export interface SurfaceProps {
  /** card: a block on the canvas. panel: a section inside a card, no outline. raised: a block standing up from a card. overlay: above the page. outline: an edge and no fill, for a small block on a card. */
  variant?: "card" | "panel" | "raised" | "overlay" | "outline" | "glass";
  /** Swaps the edge for a state colour; a word inside should say the state too. */
  tone?: "default" | "negative" | "warning";
  /** --pad-card on every side. */
  padded?: boolean;
  /** The element: div by default. */
  as?: string;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** The ground a part sits on, in five steps, with a state-coloured edge. */
export declare function Surface(props: SurfaceProps): JSX.Element;

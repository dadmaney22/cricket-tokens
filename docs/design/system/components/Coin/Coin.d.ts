export interface CoinProps {
  face?: "Heads" | "Tails";
  /** Your side won the toss: the coin takes the accent. */
  won?: boolean;
  caller?: string;
  winner?: string;
  /** Toss it as the part mounts: flip and land over --duration-toss (review item 16). Off, or under prefers-reduced-motion, it is shown landed. */
  toss?: boolean;
  /** Called once the coin is down (at once when nothing moves): a screen moves focus to the first choice. */
  onLanded?: () => void;
  /** What follows the toss (the result, who called, the choice): faded in as it lands, in a polite live region. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** The toss coin: tossed and landed, or shown fallen. */
export declare function Coin(props: CoinProps): JSX.Element;

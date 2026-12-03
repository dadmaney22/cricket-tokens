export interface RankMoveProps {
  /** Places moved since the last reading: above zero up, below zero down, zero no change. */
  by?: number;
  /** New to the table (with no `by`): the word "New". */
  fresh?: boolean;
  /** A place at the start, in words: "4th". With `to`, the from-to form. */
  from?: string;
  /** A place at the end, in words: "3rd". */
  to?: string;
  /** The accessible name; defaults to "up 2", "down 1", "no change", "new" or "from 4th to 3rd". */
  label?: string;
  style?: React.CSSProperties;
}
/** How a position moved: a chevron and the places, or a place to a place. Never colour alone, and no colour of its own. */
export declare function RankMove(props: RankMoveProps): JSX.Element;

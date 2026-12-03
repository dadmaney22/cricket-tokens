export interface BracketSide {
  /** A known side: its code (the Roundel) and its name. */
  code?: string;
  name?: string;
  /** A side not yet known: the rule that will fill the slot, "Winner of Group A". Never "TBD". */
  rule?: string;
  /** The managed side: the You Tag. */
  you?: boolean;
  /** Won the tie: the name at 600 and a tick, and "won" in the tie's name. */
  won?: boolean;
  /** Lost the tie: the name in the secondary ink. */
  lost?: boolean;
}
export interface BracketTie {
  /** "Semi-final 1", "Final". */
  name: string;
  /** "Wed 4 Mar". */
  date?: string;
  /** The two sides, known or by their rule. */
  sides: [BracketSide, BracketSide];
  /** How it was settled, in words: "South Africa won by 5 wickets", "Tied; South Africa won the super over". None: "to be played". */
  result?: string;
  /** Played: the tie is the Button atom's row and opens its match. */
  played?: boolean;
  /** The tie last opened: the row's selection. */
  selected?: boolean;
  onOpen?: () => void;
  /** The tie's accessible name; composed from its parts when omitted. */
  label?: string;
}
export interface BracketProps {
  /** Left to right: "Quarter-finals", "Semi-finals", "Final". Each round has half the ties of the one before. */
  rounds?: Array<{ name: string; /** On the round's line: "Wed 4 – Thu 5 Mar". */ note?: string; ties: BracketTie[] }>;
  /** The list's name: "T20 World Cup 2026, knockout". */
  label?: string;
  /** Called with a played tie when it is pressed, if the tie has no onOpen of its own. */
  onOpen?: (tie: BracketTie) => void;
  style?: React.CSSProperties;
}
/** A knockout drawn as its shape: rounds left to right, each tie its sides, date and result, a side not yet known named by its rule. */
export declare function Bracket(props: BracketProps): JSX.Element;

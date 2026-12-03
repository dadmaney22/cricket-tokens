export interface ObjectiveRowProps {
  /** The importance, U1's three words: "Required" (warm, triangle), "Expected" (info, diamond), "Hoped for" (plain). */
  importance: "Required" | "Expected" | "Hoped for" | string;
  /** Overrides the importance's Tag tone. */
  tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info";
  /** Overrides the importance's Tag mark. */
  mark?: "dot" | "none" | "square" | "triangle" | "diamond" | "star";
  /** What the board asks: "Win the home series". */
  text: string;
  /** Where it is judged: "v England · 3 Tests", "T20 World Cup 2027". */
  where?: string;
  /** Its status, a closed set; omitted on an offer, which is not judged yet. */
  status?: "To come" | "On course" | "In doubt" | "Met" | "Missed" | "Void";
  /** The one fact the status turns on: "1–1 with one Test to play", "From 4 Jun", "The series was cancelled on 2 Aug". */
  fact?: string;
  /** The element: "li" (default, inside a ul.cm-objectives) or "div" (then role="listitem"). */
  as?: "li" | "div";
  style?: React.CSSProperties;
}
/** One of the board's objectives: importance, what and where, and its status as a shape, a word and a fact. */
export declare function ObjectiveRow(props: ObjectiveRowProps): JSX.Element;

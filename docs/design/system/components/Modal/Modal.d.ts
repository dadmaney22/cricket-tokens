export interface ModalRow {
  /** An Icon name at the row's start: "medal" for the player of the match, "trophy" for a series. */
  icon?: string;
  /** Set over the value as the Text atom's label: "Player of the match". */
  label?: React.ReactNode;
  /** The row's fact, in 600: "Brydon Carse", "England lead 2-0". */
  value: React.ReactNode;
  /** At the row's end: his figures, or a note ("1 Test to play"). */
  aside?: React.ReactNode;
  /** The aside is a figure: 600 and tabular. Otherwise it is a secondary note. */
  figure?: boolean;
  /** A line under the value. */
  sub?: React.ReactNode;
}
export interface ModalScore {
  /** The side's code, drawn as its Roundel: "PAK". */
  code?: string;
  /** The score: "156/4". */
  value: React.ReactNode;
  /** "47.6 ov". */
  overs?: React.ReactNode;
  /** The lead or the target: "Trail by 89". */
  note?: React.ReactNode;
}
export interface ModalBand {
  /** The kind of moment, as a word: "Wicket", "Dropped", "Hundred", "Lunch", "Stumps", "Innings closed". */
  kind: string;
  /** The wash and the word's ink: a wicket negative, a drop warning, a milestone accent, an interval or an innings closed info. */
  tone: "negative" | "warning" | "accent" | "info";
  /** The match state, right of the word: "2nd session", "Day 2"; "2nd innings", "Powerplay". Divided by thin strong rules. */
  state?: string[];
  /** The day, after the state, when it is given apart from it: "Day 2". */
  day?: string;
  /** The time of day, after the clock Icon: "17:22". */
  time?: string;
}
export interface ModalProps {
  /** Above the head, as the Text atom's label: "Result". */
  eyebrow?: React.ReactNode;
  /** A side's code, drawn as the large Roundel before the title: the winner. */
  roundel?: string;
  /** The outcome: "England won by four wickets". */
  title: React.ReactNode;
  /** The line under it: "With 26 overs left on day four"; "Next in: Joe Root". */
  sub?: React.ReactNode;
  /** The score in the head, right of the title behind a rule, in the score band's type. Every moment card and question carries it. */
  score?: ModalScore;
  /** A moment card's event band above the head (review item 18): the kind as a word in its tone, the match state and the time. */
  band?: ModalBand;
  /** The title at the card-title size, smaller than a result's headline: every moment card. */
  compact?: boolean;
  /** The result's rows only. A moment card or a question has none: its body is `children`. */
  rows?: ModalRow[];
  children?: React.ReactNode;
  /** The foot: Close. */
  actions?: React.ReactNode;
  /** Clicking the scrim or Escape. */
  onClose?: () => void;
  width?: number;
  /** The result's three beats: the winner line, then the margin, then the rows, each fading and lifting in turn. A click or a key shows all three at once. */
  beats?: boolean;
  /** A rare career moment (a trophy, a job offer, being sacked): the panel lifts, the headline lands, the detail and the actions follow, about --duration-ceremony in all. A click or a key shows it all at once. */
  ceremony?: boolean;
  style?: React.CSSProperties;
}
/** A centred panel over a scrim, for an outcome the manager must see or a question play waits on. */
export declare function Modal(props: ModalProps): JSX.Element;

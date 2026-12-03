export interface FeedRowProps {
  /** What it is, in the chronicler's or the sender's words: "Naseem Shah is out until Mon 22 Jun". */
  title: string;
  /** Who it comes from (an inbox item: Medical, Selectors, Match day), or in News the kind in words (Result, Hundred). */
  sender?: string;
  /** The sender's Icon name: medic, users, ball, trophy, bat, cal, clip, contract, scope, mic, chat, whistle, dumb, user. */
  icon?: string;
  /** When, in the world's dates: "Now", "Sat", "20 May". */
  when?: string;
  /** blocks (a decision on its deadline day: the warm wash, Tag Blocks with a triangle), decision (Tag Decision), unread, read (the double tick), done (Tag Done), closed (Tag Closed). */
  state?: "blocks" | "decision" | "unread" | "read" | "done" | "closed";
  /** done and closed: what was decided and when, or why it closed. */
  line?: string;
  /** News's one-line form: dot, date, icon, sentence, kind. */
  compact?: boolean;
  selected?: boolean;
  /** A row in a listbox: role option and aria-selected (the inbox). */
  option?: boolean;
  onClick?: () => void;
  /** Overrides the accessible name (sender, title, when, the state in words). */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** One line of the feed: an inbox item on the Hub's Overview and Inbox, and a line of the world's record in News. */
export declare function FeedRow(props: FeedRowProps): JSX.Element;

export interface ButtonProps {
  /** primary is filled mint, AT MOST ONE PER SCREEN. emphasis is the accent's subtle tint and edge with ordinary ink: a lead that is not the one primary, or a control the size of a card. default is bordered, the everyday control and every secondary action. quiet is text only. danger is bordered in the negative colour, for an action that loses something. alert is the primary action in the warm fill when a decision is waiting (ContinueButton). row is a line of a list you press to choose it: full width, left-aligned, the body weight. (ghost is read as default; link is an earlier variant kept until its callers move.) */
  variant?: "primary" | "emphasis" | "default" | "quiet" | "danger" | "alert" | "row";
  /** regular is the control size; small is for a toolbar or a row; large is the display face at 18px, for the one action that moves the season on. */
  size?: "small" | "regular" | "large";
  /** An Icon name (or an element) drawn before the label. */
  icon?: string | React.ReactNode;
  /** An Icon after the words: "Open statistics" with a trailing `right` arrow (review item 29). */
  iconEnd?: string | React.ReactNode;
  children?: React.ReactNode;
  /** A second line inside the control, at the micro size: with `block` and `align="left"`, the block choice's "where this goes". */
  caption?: string;
  /** The full width of its column. With `align="left"` and a `caption`, the block choice: one of a short list of destinations (the start screen). */
  block?: boolean;
  disabled?: boolean;
  /** left puts the words at the start (the block choice); centre is the default. */
  align?: "left" | "center" | "right";
  /** The shared selection state: a row chosen, a card picked, a filter on. A selected row is the key fill and 600, with no edge. */
  selected?: boolean;
  /** A row's own state: warm is a row waiting on the manager (an inbox message that blocks play), the warning wash, kept when selected. Its words say so too. */
  tone?: "warm";
  /** A row drawn as a ledger line: a hairline under it and square corners (the inbox). */
  ruled?: boolean;
  /** A row in a bound list (role="listbox" around it, which owns the one selection and the arrow keys): role="option" with aria-selected. Drawn exactly as a row. */
  option?: boolean;
  /** The composing part's hook for placing the button and laying out what it holds; never for its look. */
  className?: string;
  onClick?: () => void;
  /** Press and hold, for a decision that cannot be taken back (declaring): `onClick` is taken only after a hold of --duration-hold-confirm, by the pointer or Space or Enter, while a fill grows across the button; letting go early cancels. A press that is not held is the confirm step: `confirm`, or else the button arms and a second press (click, tap, Space or Enter) takes the action. */
  hold?: boolean;
  /** With `hold`: the screen's own confirm step (a confirm dialog), called by a press that was not held. Without it the button arms itself. */
  confirm?: () => void;
  /** With `hold`, armed: the words it says until the second press. "Press again to confirm". */
  armedLabel?: string;
  style?: React.CSSProperties;
}
/**
 * The button, in seven variants and three sizes. Filled mint for the one primary action, a tint for a lead, bordered for everything else, a row for a line of a list.
 * @startingPoint section="Atoms" subtitle="Button variants, sizes and states" viewport="700x300"
 */
export declare function Button(props: ButtonProps): JSX.Element;

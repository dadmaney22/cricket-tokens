export interface DecisionCardProps {
  /** The question: "Enforce the follow-on?" */
  title: string;
  /** The fact it turns on: "England are 213 behind." */
  children?: React.ReactNode;
  /** The answers, for the card to draw as Buttons: their words, which one the captain would give, and a tooltip. */
  answers?: { label: string; suggested?: boolean; detail?: string; onClick?: () => void }[];
  /** equal: every answer the same bordered Button, none nudged. suggested: the suggested answer is the primary Button, the others bordered (the follow-on). */
  variant?: "equal" | "suggested";
  /** Buttons of the caller's own, drawn as given; still read for a card with no `answers`. */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A question the match is waiting on: its answers equal, or the captain's suggestion leading. */
export declare function DecisionCard(props: DecisionCardProps): JSX.Element;

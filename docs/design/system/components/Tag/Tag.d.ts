export interface TagProps {
  /** neutral a fact that is not a state, accent a good state (mint), positive a good result, negative a problem, warning needs watching, info neutral news. */
  tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info";
  /** plain (the default): no container, the word in its ink (item 3, 2026-11-23). pill: filled, for a fact that does not change (unchanged, until reviewed). */
  shape?: "plain" | "pill";
  /** state (default): the icon and the word in the tone's ink. reputation: the word alone in the tone's ink. fact: the plain word in the primary ink. */
  kind?: "state" | "reputation" | "fact";
  /** A state's kit Icon, before the word: medic (Injured), alert (Doubt, Blocks), plane (On duty), trend (In form), play (Live), check (Result), clock (Planned). It keeps a state from resting on colour alone. */
  icon?: string | React.ReactNode;
  /** Given, the Tag is the action form: a small bordered button (always a pill). */
  onClick?: () => void;
  /** The action form's selected state. */
  pressed?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** The small label: a state (icon and coloured word), a reputation (coloured word), a fact (plain word), with no container; or a filled pill. With onClick, a small bordered action. */
export declare function Tag(props: TagProps): JSX.Element;

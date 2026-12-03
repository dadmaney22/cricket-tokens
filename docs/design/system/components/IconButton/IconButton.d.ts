export interface IconButtonProps {
  /** An Icon name. */
  icon?: string;
  /** Required: the accessible name and the tooltip. An icon never carries meaning alone. */
  label: string;
  /** quiet has no outline until hovered (a row's action, a stepper's − and +); bordered keeps one (the header band's history arrows). */
  variant?: "quiet" | "bordered";
  /** regular is --icon-button-size, small --icon-button-size-small. */
  size?: "small" | "regular";
  /** The selected state (a toggled view), drawn as the shared selection fill. */
  active?: boolean;
  disabled?: boolean;
  /** A glyph of the caller's own, for a part that draws one. */
  children?: React.ReactNode;
  /** The composing part's hook for placing it (a close at the end of a row); never for its look. */
  className?: string;
  onClick?: () => void;
  style?: React.CSSProperties;
}
/** A square icon action, always labelled: reorder a row, replay a ball, the − and + of a stepper. */
export declare function IconButton(props: IconButtonProps): JSX.Element;

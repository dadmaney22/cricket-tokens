export interface ActionRowProps {
  children?: React.ReactNode;
  /** Pushed to the right end. */
  actions?: React.ReactNode;
  /** Folds onto a second line rather than squeezing. */
  wrap?: boolean;
  style?: React.CSSProperties;
}
/** Content on the left, actions on the right. */
export declare function ActionRow(props: ActionRowProps): JSX.Element;

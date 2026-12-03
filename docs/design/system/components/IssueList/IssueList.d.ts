export interface IssueListProps {
  items: Array<{ tone?: "negative" | "warning"; title: string; text?: string; action?: React.ReactNode }>;
  /** The list's accessible name. */
  label?: string;
  style?: React.CSSProperties;
}
/** Problems that need a decision, each with its action. */
export declare function IssueList(props: IssueListProps): JSX.Element;

export interface ScreenTitleProps {
  title: string;
  /** One fact under the title. */
  line?: React.ReactNode;
  /** Extra content under the line, such as a status. */
  children?: React.ReactNode;
  /** The screen's primary action: "Save tactics". */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** A screen's own title, its line, and its primary action. */
export declare function ScreenTitle(props: ScreenTitleProps): JSX.Element;

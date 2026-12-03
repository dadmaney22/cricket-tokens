export interface TabPanelProps {
  /** The chosen tab: when it changes, the new content arrives. */
  view: string | number;
  /** The chosen tab's content. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** What sits under a row of tabs: the chosen tab's content, which fades and rises in when the tab changes. */
export declare function TabPanel(props: TabPanelProps): JSX.Element;

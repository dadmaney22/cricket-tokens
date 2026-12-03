export interface TabBarProps {
  tabs?: Array<string | { value: string; label: string; count?: number; external?: boolean }>;
  value?: string;
  onChange?: (value: string) => void;
  aside?: React.ReactNode;
  style?: React.CSSProperties;
  /** "page": a screen's own tab row, Inter at body size. The default is the compact row. */
  size?: "page";
  /** The tablist's accessible name. "Sections". */
  label?: string;
}
/** The second level: the screens inside the area the rail has chosen. SegmentItem tabs: display face, accent rule under the selected tab; a count is the accent pill Tag. */
export declare function TabBar(props: TabBarProps): JSX.Element;

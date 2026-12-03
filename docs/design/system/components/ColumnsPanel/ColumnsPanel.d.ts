export interface ColumnsPanelProps {
  title?: string;
  /** A column the game cannot fill yet: `disabled` with a `reason` ("not counted yet"). */
  groups: Array<{ label: string; items: Array<{ label: string; checked?: boolean; disabled?: boolean; reason?: string }> }>;
  onToggle?: (group: number, item: number) => void;
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** Which columns a player table shows, grouped; columns not counted yet stay listed, disabled. */
export declare function ColumnsPanel(props: ColumnsPanelProps): JSX.Element;

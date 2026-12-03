export interface PopoverProps {
  title: React.ReactNode;
  onClose?: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode;
  width?: number;
  style?: React.CSSProperties;
}
/** A titled panel that opens over the screen from its control. */
export declare function Popover(props: PopoverProps): JSX.Element;

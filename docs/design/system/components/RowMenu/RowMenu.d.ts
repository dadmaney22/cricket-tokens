export interface RowMenuProps {
  /** The man the menu is for: "Babar Azam · No. 4", "Mir Hamza · reserve". */
  title?: string;
  items: Array<{
    label?: string;
    /** An Icon name before the label: "role-keeper", "swap", "up", "down", "user". */
    icon?: string;
    /** A subscript on the icon: the new-ball "1" and "2". */
    sub?: string;
    /** A letter or number in a small square instead of an icon: "C" (filled), "12". */
    badge?: string;
    /** Draws the badge outlined rather than filled (the twelfth man's). */
    badgeOutline?: boolean;
    disabled?: boolean;
    /** Why a disabled action cannot be taken: "Not a bowler", "Injured". */
    reason?: string;
    onSelect?: () => void;
    divider?: boolean;
  }>;
  /** The accessible name; defaults to the title. */
  label?: string;
  /** Escape, and Tab leaving the menu, call this; the screen closes the menu, and focus returns to the control that opened it. */
  onClose?: () => void;
  style?: React.CSSProperties;
}
/** The actions for one man in a table: a header, an icon per action, disabled actions kept with their reason. */
export declare function RowMenu(props: RowMenuProps): JSX.Element;

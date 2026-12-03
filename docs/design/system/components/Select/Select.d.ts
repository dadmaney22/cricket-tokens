export interface SelectOption {
  value: string;
  label: string;
  /** A leading mark: a side's Roundel (`roundel`, its code) or an Icon (`icon`, its name). The closed control shows the chosen option's mark too. */
  mark?: { roundel?: string; icon?: string };
  /** A short muted note at the option's right end: "In progress", "Not started". */
  sub?: string;
  disabled?: boolean;
}
export interface SelectProps {
  /** The label above a regular Select. */
  label?: string;
  options?: Array<string | SelectOption>;
  /** regular: a raised, bordered control. inline: smaller and borderless until hovered, for a table cell. */
  variant?: "regular" | "inline";
  /** The earlier way to say variant="inline". */
  inline?: boolean;
  /** The chosen option's value: the Select is controlled. */
  value?: string;
  /** The first option chosen in an uncontrolled Select. */
  defaultValue?: string;
  /** Called with the chosen option's value (not a DOM event: the control is not a native select). */
  onChange?: (value: string) => void;
  /** A search row heads the open list and filters it as the manager types. Default: more than ten options. */
  searchable?: boolean;
  /** The search row's words before anything is typed, the list's own ("Type to find a country", board DropB). Default "Type to find". */
  searchPlaceholder?: string;
  /** Shown open from the start: the design system's preview draws the open list (board DropB). */
  defaultOpen?: boolean;
  disabled?: boolean;
  /** What the closed control says when no option is chosen. */
  placeholder?: string;
  id?: string;
  style?: React.CSSProperties;
}
/** A dropdown, as a raised control or inline in a table row; its list is the game's own, floating over the page. */
export declare function Select(props: SelectProps): JSX.Element;

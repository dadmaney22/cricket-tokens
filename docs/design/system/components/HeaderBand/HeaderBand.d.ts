/** An area or a link in the band: a label, or the label with its state. */
export type HeaderBandItem = string | {
  label: string;
  /** Decisions outstanding there (T1 and T2 only): on an area a warm chip with the number, on a link a warm dot; the name carries the number either way ("Selection 2 decisions" for an area, which starts with what is drawn; "Squad, 2 decisions" for a link). */
  count?: number;
  /** Greyed: the place exists but not now. Still focusable; the reason is its tooltip and description. */
  reason?: string;
  /** The game will have it and does not yet: drawn as a built link, opens a placeholder screen, named "planned". */
  planned?: boolean;
};
export interface HeaderBandHistory {
  disabled?: boolean;
  /** Why it is disabled: "Nothing to go back to". */
  reason?: string;
  /** The arrow's accessible name when the screen knows where it goes: "Back to Players". Without it: "Back" or "Forward". */
  name?: string;
  onClick?: () => void;
}
export interface HeaderBandSearch {
  /** Open: the field takes the search button's place in the band, and the date's until it closes. */
  open?: boolean;
  placeholder?: string;
  value?: string;
  onChange?: (e: any) => void;
  onOpen?: () => void;
  onClose?: () => void;
  /** The field's accessible name: "Search players, sides, competitions and venues". */
  label?: string;
  /** The SearchResults hung under the field. With them the field is a combobox that controls their list. */
  results?: React.ReactNode;
  /** The results' listbox id, for aria-controls. Default "search-results". */
  listId?: string;
  /** The highlighted row's id, for aria-activedescendant, when the screen owns the highlight (give it to the results as `selected` too). None while nothing is highlighted (a shared name on top). Without it and `onActive`, the part holds the highlight. */
  activeId?: string;
  /** Down or Up in the field moved the highlight to this row: the screen that owns it sets `activeId` and the row's `selected`. */
  onActive?: (id: string) => void;
}
export interface HeaderBandProps {
  /** BRAND form: before a game exists. The mark and the name only. */
  brand?: boolean;
  /** The managed side. Its colour washes in from the left. null: no side (sacked, waiting for an offer): an empty dashed crest named "No side" and no wash. */
  team?: string | null;
  /** FULL form: the six areas. */
  main?: HeaderBandItem[];
  active?: string;
  /** FULL form: called with the name of the area pressed. Never called for a greyed one. */
  onMain?: (name: string) => void;
  /** FULL form: the second row of links, and which is current. */
  subs?: HeaderBandItem[];
  sub?: string;
  /** FULL form: called with the name of the link pressed. Never called for a greyed one. */
  onSub?: (name: string) => void;
  /** FULL form: the history arrows. */
  back?: HeaderBandHistory;
  forward?: HeaderBandHistory;
  /** FULL form: Search, the band's only tool. */
  search?: HeaderBandSearch;
  clock?: { date: string; detail: string };
  /** FULL form: props for the Continue button. */
  cont?: { label?: string; sub?: string; alert?: boolean; count?: number; working?: boolean | { done: number; total: number }; onClick?: () => void };
  /** SIMPLE form (no `main`): a title, a side roundel, a note and actions. */
  title?: string;
  side?: string;
  sideCode?: string;
  note?: string;
  actions?: React.ReactNode;
  /** The autosave's count this sitting: each new count shows "Saved" by the date, held for --duration-hold, then gone. No toast. */
  saved?: number;
  style?: React.CSSProperties;
}
/** The band across the top of every screen. Full form carries the nav, Search and Continue; the simple form is a titled band; the brand form stands before a game exists. */
export declare function HeaderBand(props: HeaderBandProps): JSX.Element;

export interface SearchResultsItem {
  /** The row's id: the field's aria-activedescendant names it while it is highlighted. */
  id?: string;
  /** The name as the row shows it. */
  name?: string;
  /** A player: his role glyph (an Icon role name, "role-batter"); the row is then PlayerName over his line. */
  role?: string;
  /** A side: its code, drawn as the small Roundel before the name. */
  code?: string;
  /** A competition or a venue: an Icon name ("trophy", "conditions"). */
  icon?: string;
  /** The line under the name that tells it apart: "Pakistan · Seam bowler · born 1999 · 9 Tests · Cricsheet 27c5715d". */
  line?: string;
  /** Tags after the name: "Same name" (info), "Retired" (neutral). A string is a neutral Tag. */
  tags?: Array<string | { text: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string }>;
  /** The kind, on the right: "Player", "Side", "Competition", "Venue". */
  meta?: string;
  /** The highlighted row: the row's selection and aria-selected. */
  selected?: boolean;
  /** A row past the list: "93 more not shown. Narrow with Country or Role.", "All 143 players". */
  more?: string;
  /** The accessible name, when the row's own words would be misread (an identifier read character by character). */
  label?: string;
  onOpen?: () => void;
}
export interface SearchResultsGroup {
  /** "Players", "Sides", "Recent, this sitting", "Every nation", "Closest names". */
  name: string;
  /** Shown after the name: "Players · 3". */
  count?: number | string;
  /** After the count: "showing 50". */
  note?: string;
  items?: SearchResultsItem[];
  /** Compact rows laid across: Every nation in three. */
  columns?: number;
  /** What an empty group says. Default "None". */
  none?: string;
}
export interface SearchResultsProps {
  /** The head's title, as Popover's head draws it (U0-BUILD-1). Default "Search". No close: the open field's is the one. */
  title?: React.ReactNode;
  kinds?: string[];
  /** The kind chosen: All, Players, Sides, Competitions, Venues. */
  kind?: string;
  onKind?: (kind: string) => void;
  /** What narrows a kind, after it in the head: Country and Role Selects under Players. */
  filters?: React.ReactNode;
  /** In a fixed order: Players, Sides, Competitions, Venues. */
  groups?: SearchResultsGroup[];
  /** Nothing matched: an EmptyState above the groups that are the way on. */
  empty?: { title: string; line?: string };
  /** One line of keys. */
  foot?: string;
  /** The listbox's id, which the field's aria-controls names. Default "search-results". */
  id?: string;
  /** The highlighted row by id, beside any item's own `selected`: the header band passes it when it holds the highlight. A row with no `id` gets one from its place. */
  activeId?: string;
  label?: string;
  /** Called with an item when its row is pressed, if the item has no onOpen of its own. */
  onOpen?: (item: SearchResultsItem) => void;
  style?: React.CSSProperties;
}
/** What the band's search finds: the kind, the results grouped by kind in a fixed order, each row telling what it is apart, and the keys. */
export declare function SearchResults(props: SearchResultsProps): JSX.Element;

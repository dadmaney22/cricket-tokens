# SearchResults

What the header band's search finds (X-34, world browse and search, U5, 2026-11-03): the list that hangs under the open field, right-aligned to it, so it never covers Continue. HeaderBand's `search.results` takes it, and the field becomes a combobox controlling its list.

```jsx
<SearchResults kind="All" groups={[
  { name: "Players", count: 2, items: [
    { id: "r1", role: "role-seam-bowler", name: "Khurram Shahzad", tags: [{ text: "Same name", tone: "info" }],
      line: "Pakistan, Seam bowler, born 1999, 9 Tests, Cricsheet 27c5715d", meta: "Player" },
    { id: "r2", role: "role-batter", name: "Khurram Shahzad", tags: [{ text: "Same name", tone: "info" }],
      line: "Pakistan, Middle-order batter, born 2008, uncapped, PAK North, new this world", meta: "Player" } ] },
  { name: "Sides", count: 0 }, { name: "Competitions", count: 0 }, { name: "Venues", count: 0 },
]} />
```

**It carries Popover's head** (the user's U0-BUILD-1, 2026-11-03): the search popover keeps its titled head, and no head-less Popover goes into the system. `title` ("Search" unless told otherwise) sits in the mini-title face above a rule, drawn by the same rule in `bundle.css` as Popover's own head, so there is one Popover look. Like a Popover given no `onClose`, it has no close of its own: the open field's close is the one close, and Escape closes the field and the results together. It is not built on Popover, because an organism is built only from the levels below it; it carries the head instead (X-34's U5-UI-15, which supersedes U5-UI-2's "not a Popover, no titled head"). Its ground is the Surface atom's overlay, which is Popover's: the overlay fill, the strong edge, the medium radius.

**The kind row**, under the head, is the kind, a Segmented (All · Players · Sides · Competitions · Venues), and whatever narrows a kind (`filters`: Country and Role Selects under Players). It wraps to a second line at the 1280 floor rather than scrolling sideways.

**The list** is one listbox, grouped by kind in a fixed order (Players, Sides, Competitions, Venues), each group a `role="group"` named by its heading and count ("Players · 143, showing 50"). An empty group says *None* rather than vanishing, so the manager learns that the word is not a side either. A `columns` group lays compact rows across (*Every nation*, three to a row). `empty` puts an EmptyState above the groups when nothing matched; the groups after it are the way on (*Closest names*, *Every nation*), so the list is never a dead end. A `more` row says how many are past the list and how to reach them; there is no infinite scroll.

**A row** is the Button atom's row as an `option`, never a tab stop: the focus stays in the field and the arrows move the highlight (HeaderBand's keys; the field's `aria-activedescendant` names the row's `id`, and a row given none gets one from its place). The highlighted row is the row's selection, a fill. A **player** is two lines: the PlayerName (role glyph and name), his Tags after it (*Same name*, *Retired*), and the line that tells him apart under it (country, role, born, caps; for a shared name the Cricsheet identifier, or *new this world*). A **side** leads with its Roundel, a **competition** or a **venue** with its Icon. The right column names the kind (*Player*, *Side*), so a mixed list reads without its headings. Two men of one name are always two rows: a result is a person, never a name.

**Every word is the secondary ink**, never the muted: the muted ink is 3.85:1 on the overlay surface in the dark theme and 3.18:1 on a highlighted row. A row's accessible name is the two lines it shows, its Tags included (what is seen is what is heard); `label` replaces it where the words would be misread (an identifier spelled out).

Sizes: `--search-results-width` (560) and `--search-results-height` (470, the most it grows under the band at 720; the list scrolls inside it). The head takes 36 of the 470 (10 above the title, 17 of it, 8 below, the rule), which the list gives up: the cap is the frame's, so it still ends 192 short of the 720 floor (its top is 58 below the frame's). Built from Surface, Segmented, Button, PlayerName, Roundel, Icon, Tag, Text and EmptyState.

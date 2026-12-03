# HeaderBand

The band across the top of every screen, in three forms.

BRAND, when you pass `brand`: before a game exists (the front door, career setup, Load game, an exhibition's setup, Settings opened from the front door). The BrandMark atom at 28px (the ridge alone) and the name in plain display type, on the canvas: no areas, no tools, no Continue and no team wash, because there is nothing to navigate yet. The front door itself drops even this for the stitched Wordmark.

```jsx
<HeaderBand brand />
```

FULL, when you pass `main`: history arrows, the 62px team crest (a roundel, never a real club crest), a two-row nav (Barlow Condensed 700 at 22px over 12.5px sub-links), Search, the date, and Continue. The managed side washes in from the left as one gradient.

```jsx
<HeaderBand team="PAK" active="Squad" sub="Selection"
  main={["Hub", { label: "Squad", count: 2 }, { label: "Match day", reason: "No match today. Next: Pakistan v England, 1st Test, Thu 4 Jun" }, "Series", "Pathway", "Office"]}
  subs={["Players", { label: "Selection", count: 2 }, "Fitness", { label: "Contracts", planned: true }, { label: "Training", planned: true }]}
  back={{ disabled: true, reason: "Nothing to go back to" }}
  clock={{ date: "Mon 1 Jun 2026", detail: "Squad due Wed 3 Jun" }} cont={{ label: "Response required", sub: "Squad due Wed 3 Jun", count: 2, alert: true }} />
```

**The game frame** (X-33, 2026-11-03) settled what the full form carries:

- **Six areas, always**: Hub, Squad, Match day, Series, Pathway, Office (Ctrl+1 to Ctrl+6).
- **Search is the only tool.** No notifications bell: Continue carries the decision count and Hub › Inbox holds the list. No settings gear: settings is Office › Settings. `search.open` puts the field (TextField, `--search-width`) in the search button's place and the date's, with a close; the date returns when it closes. At 1280 the band has no room for both, and Continue never moves. Ctrl+F opens it.
- **An area or a link is a string or `{ label, count, reason, planned }`.**
  - `count`: decisions outstanding there, T1 and T2 only, never news. **On an area**, a warm chip with the number after the label, Continue's colour, because Continue totals the same decisions. **On a link**, a small warm dot and no number: the area above it already says how many. Either way the accessible name carries the number: "Squad, 2 decisions", "Selection, 2 decisions".
  - `reason`: **greyed**, the place exists but not now (Match day between fixtures; Series in a single match). The disabled opacity, **still focusable**, `aria-disabled` with the reason as its tooltip and in its name, because the reason is the point. Never `disabled`, which would drop it from the keyboard. Pressing it does nothing.
  - `planned`: the game will have it and does not yet. **Drawn exactly as a built link** (the user, 2026-11-03), it opens the placeholder screen (see EmptyState) and its accessible name says "planned". A link that will never apply to this career (club links in a nation career) is not drawn at all.
- **History**: `back` and `forward` take `{ disabled, reason, onClick }`. They step through every screen of the sitting, each restored; Back is disabled on the first, "Nothing to go back to".

- **Search's results** (X-34, 2026-11-03): `search.results` takes the **SearchResults** organism, which hangs under the open field, right-aligned to it, so it never covers Continue. With results the field is a **combobox** controlling their list (`role="combobox"`, `aria-expanded`, `aria-controls` the list's `listId`, `aria-autocomplete="list"`, `aria-activedescendant` the highlighted row's `activeId`): the focus stays in the field and the arrows move the highlight. `search.label` is the field's accessible name, "Search players, sides, competitions and venues". Escape closes the field and its results together. The results carry Popover's titled head, "Search" (the user's U0-BUILD-1), and no close of their own: the field's close is the one close.
- **The search's keys** (X-39) are the part's, in the field, over the list it controls:

  | Key | Does |
  |---|---|
  | Down, Up | Move the highlight to the next or previous row (Down from none to the first, Up from none to the last; no going round). The focus stays in the field, `aria-activedescendant` names the row and the row is `aria-selected` |
  | Enter | Presses the highlighted row. With none highlighted it does nothing |
  | Escape | Calls `onClose`, which shuts the field and its results together; the focus goes back to the Search button, as after the close button |

  A key a control inside the results already used (a filter's open list) is left to it. A screen that owns the highlight passes `onActive` and `activeId`; without them the part holds it and hands it to the results as `activeId`. A new `value` clears it. Ctrl+F is the screen's.
- **No side** (P2-04, 2026-11-03): `team={null}` is a manager the board has sacked, waiting for an offer. The crest is an **empty dashed ring** in the muted ink, named "No side", and the band draws **no wash**, because there is no side to wash it with (removing the wash is not a new surface for it). The areas that need a side (Squad, Match day) are greyed by the screen with their reason, "You have no side. Offers come to Office › Manager.", never hidden; Continue reads *Wait*.

Keyboard: Back, Forward, the area row (one stop, arrows inside), the link row (one stop), Search, Continue. The current area and link are `aria-current`.

SIMPLE, with no `main`: a title, an optional side roundel, a clock and actions, for a page with no nav of its own.

An area with a count is named "Selection 2 decisions": its name starts with the words and figure drawn on it (WCAG 2.5.3). A link's count is a dot, and its name is "Squad, 2 decisions". `back` and `forward` take a `name` ("Back to Players") for the accessible name of the arrow.

## Motion

`saved` (the autosave's count): each new count shows "Saved" by the date, fading in over `--duration-fast`, held for `--duration-hold`, then fading out. No toast; a failed save is a Banner. Reduced motion: shown, then removed after the same hold.

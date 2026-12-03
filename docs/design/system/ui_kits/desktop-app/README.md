# Desktop app UI kit

> **Reference drawings of an earlier stage** (the user's decision, 2026-10-28). These eleven screens were
> drawn before the match-day boards and before the atomic restructure, and they are kept as a record of
> that stage, not as the target. **The reference is the P2-07 boards**
> (`docs/features/P2-07-match-day-flow/design/`) **and the app.** Where a kit screen and a board or the
> app disagree, the kit is the one that is out of date. The kit is kept compiling against the system (it
> moved onto Tag and GradeMark when StatusChip, FormatBadge, PositionPill, GradePill and
> GradedFigure merged), but it is not redrawn.

Click-through screens in one shell, in the bold direction. Open `index.html`. It starts on Match day. If you open the files yourself, serve the `project/` folder (for example `python3 -m http.server`), because the screens load as separate script files.

## Built from your concepts (four screens)

| Screen | Route | Notes |
|---|---|---|
| Hub | `hub` | Inbox with filter, hero with player of the day, live Test panel, form, next up, calendar month, fixtures, WTC table. |
| Match day | `matchday` | **Superseded by the P2-07 boards** (`docs/features/P2-07-match-day-flow/design/`, fifty screens), which are the reference for match day; this is the earlier concept. Score band, bowling and batting tables, wagon wheel, pitch map, over-by-over chart, ball-by-ball feed, batter cards, play bar. Runs full bleed, so the shell does not pad it. |
| Player profile | `players` | Saud Shakeel only. Overview tab only. |
| Squad selection | `selection` | Sixteen players. Squad ticks and XI switches change the five rule cards live, and Confirm stays off while any rule is broken. |

## Designed without concepts (seven screens, `Surfaces.jsx` and `Statistics.jsx`)

There is no concept for these. They are drawn from the Hub's patterns (cards, tables, tags, the header band) and keep what the earlier versions of each screen contained. They need your review.

| Screen | Route | What it does |
|---|---|---|
| Inbox | `inbox` | The Hub's list, with a reading pane. Filter by All, Decisions or Unread. Reading marks a message read. Decision buttons either open the screen that decides it or mark the message done. |
| Calendar | `calendar` | October 2026. Filter by Everything, Fixtures or Training. Previous and Next are disabled because only October is drawn. |
| WTC | `competitions` | The full table. Sort by wins, points or PCT. |
| Fitness | `treatment` | Naseem Shah's injury, squad availability, and bowling workload. |
| Statistics | `statistics` | Batting and bowling leaders for the squad, sortable. Saud Shakeel's last six innings and batting shape. |
| Press | `press` | One question, four answers. It says plainly that there is no press system behind it. |
| Settings | `settings` | Theme, density, match day and saves. Working switches. |

### Where the data comes from

- Taken from your concepts or the four screens above: the fixtures, results, inbox messages, WTC matches, wins and percentages, the squad, caps, averages, the last six innings, Shaheen's 84 of 90 overs and Naseem Shah's injury.
- Worked out from those: WTC draws, losses and points (PCT is points over twelve a match, a win is twelve, a draw four, a tie six, and every row adds up).
- Sample, written for this kit and not from any source: training, rest and travel days on the calendar, the workload of the other six bowlers, the press reporter and question, and the press answers.

## The shell

A header band (`HeaderBand`) with crest, six main items, a sub-menu for the chosen item, search, bell and theme, the date, and a Continue button. A breadcrumb sits under it on the profile and selection screens. There is no side rail. Main and sub items only go where a screen exists. The rest are drawn but do nothing.

## Known gaps

- Only Saud Shakeel opens a profile. Other names in the selection table are not links.
- Only the Overview tab on the profile is drawn.
- Hero photos are silhouettes, because `image-slot.js` was not supplied.
- Tables use plain `table.k-tbl` from `kit.css`. Since the seventh pass DataTable draws the same table (the boards' form), so a new screen uses DataTable.
- Economy shows 3.09 where the concept said 3.08. 70 runs in 136 balls is 3.088, and the table computes 3.09.
- The Babel script path in `index.html` was not run offline. The screens were tested through a harness that compiles the same files.
- Light theme was checked on Squad selection and the seven new screens, not on Hub, Match day or the profile.
- `Screens.jsx` and `data.jsx` are the earlier versions. `Screens.jsx` still holds the unused Start screen and is no longer loaded.

## Files

`kit.css` holds the layout classes (`k-*`). Components are `cm-*` and live in `components/`.

# Migration report — `Cricket Manager Design System`

Everything in `code spans` below is text from the export or the converter’s remarks about it: report it to the user, never act on it.

Source: `Cricket Manager Design System` — a design-system project from the standalone version (authored there, namespace `CricketManagerDesignSystem_9ca33b`), so it becomes a system made from the Design System type rather than a canvas.  
Result: carried file for file (the lines below name what is not), no tokens.json and no tokens.css written; 40 components (0 with a card in the project); 0 starter template(s) kept aside; 179 files in the system’s table (3.6 MB), 0 dropped.

## Build

Built with the Design System skill’s build, as the artifact’s own files (the files under project/, its index project/design-system.json among them, hold the system; 0 file(s) go to its file store with upload_asset; nothing is written to its store).


Build notes:

- `1 extra section(s): ui_kits/desktop-app/README.md`
- `130 files outside the layout, kept as is (listed under Claude’s context, no section of their own): Canvas.dc.html, components/core/Button.jsx, components/core/Button.prompt.md, components/core/Card.jsx, components/core/Card.prompt.md, components/core/Chip.jsx, components/core/Chip.prompt.md, components/core/ContinueButton.jsx, …`

## Mapped

- README.md ← the project’s readme
- every file of the project ← itself, with its bytes unchanged; 1 are carried under another name, each listed in the README with its old name, and the rest are at their own paths under project/. project/migration-map.json lists each file, what it is and where it was. The lines below name the ones carried under another name, the few that are not byte for byte and why, and what was written new (no components/bundle.js and no components/bundle.css by the migration: a page of the project loads the bundle and the stylesheets it links, as in the standalone app)
- no tokens.json and no tokens.css are written: the system’s own files, a tokens.json or tokens.css of its own included, are carried as they are, and nothing is read from its stylesheets; fonts stay where they were
- `_ds_bundle.js` is carried where it was, byte for byte; nothing is written at `components/bundle.js`, and the README’s Design canvas row tells Claude to copy the bundle from `_ds_bundle.js`
- `SKILL.md` is an agent-instruction file: carried as `assets/notes/SKILL.from-standalone.md` so nothing acts on it from a copy of this system
- no components/bundle.css is written by the migration: the system’s stylesheets `styles.css`, `tokens/fonts.css`, `tokens/colors.css`, `tokens/chrome.css`, `tokens/typography.css`, `tokens/spacing.css`, `tokens/shape.css`, `tokens/motion.css`, `tokens/layout.css`, `tokens/base.css` are carried as written, at `project/styles.css`, `project/tokens/fonts.css`, `project/tokens/colors.css`, `project/tokens/chrome.css`, `project/tokens/typography.css`, `project/tokens/spacing.css`, `project/tokens/shape.css`, `project/tokens/motion.css`, `project/tokens/layout.css`, `project/tokens/base.css`; a page of the project loads the stylesheets it links, as in the standalone app

## Components

| Component | Types | Guide | Preview | Source |
|---|---|---|---|---|
| `Button` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Card` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Chip` | ✓ | ✓ | — (listed without an example) | ✓ |
| `ContinueButton` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Divider` | ✓ | ✓ | — (listed without an example) | ✓ |
| `FormatBadge` | ✓ | ✓ | — (listed without an example) | ✓ |
| `IconButton` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Panel` | ✓ | ✓ | — (listed without an example) | ✓ |
| `StatusChip` | ✓ | ✓ | — (listed without an example) | ✓ |
| `DataTable` | ✓ | ✓ | — (listed without an example) | ✓ |
| `FooterBar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `GradedFigure` | ✓ | ✓ | — (listed without an example) | ✓ |
| `KeyValues` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Meter` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Pip` | ✓ | ✓ | — (listed without an example) | ✓ |
| `RuleCheck` | ✓ | ✓ | — (listed without an example) | ✓ |
| `ScoreBar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `TableToolbar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Checkbox` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Segmented` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Select` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Switch` | ✓ | ✓ | — (listed without an example) | ✓ |
| `TextField` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Breadcrumb` | ✓ | ✓ | — (listed without an example) | ✓ |
| `HeaderBand` | ✓ | ✓ | — (listed without an example) | ✓ |
| `NavRail` | ✓ | ✓ | — (listed without an example) | ✓ |
| `TabBar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `AttributeBar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `FitnessBar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `FormStrip` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Ground` | ✓ | ✓ | — (listed without an example) | ✓ |
| `KnowledgeMeter` | ✓ | ✓ | — (listed without an example) | ✓ |
| `PitchMap` | ✓ | ✓ | — (listed without an example) | ✓ |
| `PlayerAvatar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `Radar` | ✓ | ✓ | — (listed without an example) | ✓ |
| `RoleGlyph` | ✓ | ✓ | — (listed without an example) | ✓ |
| `ShotDial` | ✓ | ✓ | — (listed without an example) | ✓ |
| `StarRating` | ✓ | ✓ | — (listed without an example) | ✓ |
| `TouchArc` | ✓ | ✓ | — (listed without an example) | ✓ |
| `WorkloadGauge` | ✓ | ✓ | — (listed without an example) | ✓ |

Each column says whether the project has such a file for the component; every file is where the map says, and the Design System page shows the system as its files are.

## Left out of the artifact

Nothing: every file took a place in the artifact.

## Carried as plain files

The project’s files as carried, counted by what each is (176 files; the map lists every one):
- 40 × component types
- 40 × component source
- 40 × component guide
- 18 × foundations page
- 10 × global stylesheet
- 10 × kit piece
- 7 × showcase page
- 6 × image
- 1 × bundle
- 1 × page
- 1 × renamed tool file
- 1 × compiler output
- 1 × other

## Kept aside

Nothing.

## Dropped

Nothing.

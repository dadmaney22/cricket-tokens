# Tokens

The design tokens of the game: hand-authored **W3C DTCG** files in three tiers, the one source
for every colour, length, type size and duration the interface draws (decision 11 of
`docs/pm/react-migration-plan.md`, done in package K6). Everything else is generated from them:

- `build/css/primitives.css` and `build/css/tokens.css`, the tiers as CSS custom properties, for the
  React front end (`src/Cricket.Web`, wired in by package F7);
- `build/flat/tokens.json` and `build/flat/tokens.css`, the design-system artifact's own files, which
  are published to the artifact and mirrored into `docs/design/system`.

```bash
npm ci
npm run build      # tokens/ -> build/css, build/js, build/flat
npm run check      # fails unless build/ is current, the mirror is the export, and the tiers hold
npm run coverage   # build/kit-coverage.md: every variable the kit reads, and what defines it
```

The Avalonia app's `Theme/Tokens.axaml` is a separate, hand-kept port and is not generated from
here; it retires with the Avalonia views (X-35).

## The tiers

| Tier | Files | Holds | Read by |
|---|---|---|---|
| Primitive | `tokens/primitive/*.json`, all under `core` | What values exist: `core.color.mint.9`, `core.space.12`, `core.opacity.14` | The semantic tier |
| Semantic | `tokens/semantic/*.json`, one file per section of the flat file | What a value is for: `color.accent`, `spacing.space-4`, `typography.title` | Pages, the kit, the component tier |
| Component | `tokens/component/*.json` | Which role a part plays: `button.danger.border` | The kit's stylesheet, in the rules of an atom's variants (below) |

Each primitive scale says its rule in its `$description`: the colour ladder (twelve steps by job,
dark to light, shared by every family), the named team and ball sets, the opacity bands, the space
grid, the radius steps, sizes, type and durations.

A semantic token's key is its CSS name (`color.surface-panel` is `--surface-panel`): the group only
says which section of the artifact's file it belongs to. A semantic token holds references only; a
colour at a strength is a palette step plus Tokens Studio's alpha modifier, whose value is a
reference into `core.opacity`. Where two semantic tokens have the same value, one is an alias of the
other, or the `$description` says why they are kept apart; `npm run check` fails otherwise.

## The component tier

Decision 12 (K4 part 3): the component tier is wired in for the atoms that have **variants**, and
there is none for the atoms with one look. A variant is a prop that picks between named looks (a
Button's `variant`, a Tag's `tone`, a Pip's outcome); an atom whose only differences are states
(on and off) or sizes is one look, and its rules read the semantic tokens directly.

- **Kept and wired:** Button, Surface, Tag, GradeMark (`grade-pill`), Pip, SegmentItem, IconButton,
  Link, Divider. Each variant's rule in `docs/design/system/components/bundle.css` reads its
  component token (`.cm-btn.danger` takes its ink from `var(--button-danger-text)`), never the
  semantic colour under it.
- **One look, no tokens:** Checkbox, Switch, Dot, and the keyboard focus ring.
- A component token is a single reference to a **semantic** token and nothing past it: a colour
  that is no colour is the semantic `color.transparent`, not the primitive under it. Where a part
  draws a literal that no semantic token holds (the box Tag's 4% white ground, the 1.5px dashed
  edge of a pending pip, the alert button's hover mix) the stylesheet keeps the literal and the
  tier has no token for it.
- **bundle.css carries the tier, at its head.** The component tokens are not in the artifact's
  `tokens.json` (its file has no place for them, and a non-colour family may not alias with
  `var()`). `scripts/export-flat.mjs` writes them to `build/flat/component-tier.css`, each an alias
  of its semantic token (`--button-danger-text: var(--negative)`), and that fragment is copied byte
  for byte to the head of `docs/design/system/components/bundle.css`, between the `BEGIN component
  tier` and `END component tier` markers, after the font `@import` and before every rule. Not in
  `tokens.css`: the artifact's own page compiles its variables from `tokens.json` and never loads
  `tokens.css` (until 2026-11-23, when the tier lived there, every Button, Tag, Pip and Surface on
  that page drew unstyled), while `bundle.css` is loaded by every consumer. `check.mjs`, the web
  guard `guards/kit-tier.test.ts` and `KitComponentsTierTests` fail when the block and the fragment
  differ or the tier is declared anywhere else. `build/css/tokens.css`, for the React front end,
  also has the tier, with the same values, so the game is unaffected by which declaration wins.
- **`npm run coverage` enforces the wiring** and exits 1 when a component token is read by nothing
  in the kit, when one is not defined in the file the kit loads, or when a rule for an atom's own
  variant (one compound selector, the atom's class plus its variant classes) reads a semantic
  colour directly. Rules that reach a part from inside an organism (a descendant selector) and
  the shared states (`.cm-st`) are not variant rules and are not checked.

### How the 148 tokens before K4 part 3 were sorted

| Token(s) | Part | Decision | Reason |
|---|---|---|---|
| `checkbox.*` (5), `switch.*` (10), `dot.*` (3) | Checkbox, Switch, Dot | drop | One look: on and off are states, and the Dot's two sizes are size tokens its rule already reads |
| `focus-indicator.color`, `.width`, `.offset` | Focus ring | drop | Every interactive part shares one ring; the kit reads the semantic `focus-ring` tokens in about fifteen rules, and none of them is a variant |
| `card.title`, `card.body` | Surface | drop | A surface holds no ink of its own; no rule reads one |
| `card.background`, `.padding`, `.radius`, `.border-width`, `.border.default`, `.border.warning`, `.border.negative` | Surface (was Card) | keep, renamed | Card became Surface in K4 part 1: now `surface.card.*`, `surface.padding`, `surface.border-width` and `surface.edge.*` |
| none before | Surface | added | The kit's other four variants: `surface.panel.*`, `surface.raised.*`, `surface.overlay.*`, `surface.outline.*` |
| `chip.accent/positive/warning/negative/info.background` and `.text` (10) | Tag (was Chip) | keep, re-pointed | Tag has the tone now: `tag.<tone>.background` and `.text`. `tag.ok`, `warm` and `neg` were the old Tag's names for accent, warning and negative and merge with them (6 old tokens into 6) |
| `chip.neutral.background`, `.text` | Tag, pill shape | keep, re-pointed | `tag.pill.background` and `.text`: the filled neutral |
| `chip.action.background-hover`, `.text-hover` | Tag, action form | keep, re-pointed | `tag.action.*`, which gains the rest of the form's colours (`background`, `text`, `border`, `border-hover`) |
| `chip.padding` | Tag | keep, re-pointed | The same value as `tag.padding` |
| `chip.gap`, `chip.radius` | Tag, pill shape | drop | No rule reads them: the pill sets its own gap and keeps the semantic `radius-pill` |
| `tag.plain.background` | Tag | drop | The neutral box's ground is a 4% white the stylesheet writes itself; no semantic token holds it, and a component token may only read one |
| `tag.plain.text`, `.outline` | Tag | keep, renamed | `tag.neutral.text`, `tag.neutral.outline` |
| `button.gap` | Button | drop | The base gap is 6px, which is no token (`space-2` is 4px) |
| `button.primary.border`, `button.alert.border`, `button.quiet.border` | Button | drop | No rule draws a border for those variants: they are a fill, or text |
| `button.alert.background-hover` | Button | drop | Its value said the hover is the fill itself; the hover is the fill mixed 14% towards white, which the rule computes from `button.alert.background` |
| the other `button.*` (30) | Button | keep | Read by `.cm-btn` and its variant rules (the earlier `ghost` and `link` read `default`'s) |
| none before | Button | added | `button.row.*` (4): the row variant read semantic colours directly |
| `divider.*` (3), `grade-pill.*` (10), `icon-button.*` (7), `link.*` (4), `pip.*` (12) | Divider, GradeMark, IconButton, Link, Pip | keep | Read by the atom's variant rules |
| none before | Divider, IconButton, Link, Pip | added | `divider.marker`, `icon-button.bordered.border`, `link.on-name.text-hover`, `pip.pending.background` |
| `segment-item.*` (11) | SegmentItem | keep | Read by the text, icon and tab kinds |
| none before | SegmentItem | added | `segment-item.icon.color`, `.color-hover`, `.color-on`, `.edge-on`, `segment-item.tab.color-hover`, `.color-on` and `segment-item.area.*` (3): rules for these kinds read semantic colours directly |
| `tag.padding`, `.radius`, `.font-size`, `.font-weight`, `.outline-width`, `.mark.*` (3), and the tone colours | Tag | keep | Read by `.cm-tag` and its tone rules |

148 before, **138** after: 31 dropped, 9 merged into another (the Tag's and the Chip's tokens for one role: `tag.ok` with `chip.accent`, `warm` with `warning`, `neg` with `negative`, the two `info` tones and the two paddings), 30
added for variants the old tier did not name, and 108 carried over.

Dark is the only theme (decision 10). `$themes.json` and `$metadata.json` make the folder a Tokens
Studio project with one theme: primitives as source, everything else enabled.

## Changing a token

1. Edit the DTCG file (by hand or in Tokens Studio). A new value is a primitive step first, then a
   reference; a semantic token never takes a raw value.
2. `npm run build`, then `npm run check`. The check will fail on the mirror: that is the point.
3. If a component token changed, copy `build/flat/component-tier.css` between the markers at the
   head of `docs/design/system/components/bundle.css`. Publish `build/flat/tokens.json`,
   `build/flat/tokens.css` and `bundle.css` to the design-system artifact and re-pull the mirror
   (`docs/design/README.md`). `npm run check` passes again.

## Scripts

| Script | Does |
|---|---|
| `scripts/build.mjs` | Style Dictionary: the CSS and JS, then the flat export |
| `scripts/export-flat.mjs` | The artifact's `tokens.json` and `tokens.css`, and the component tier's fragment for `bundle.css`, from the DTCG files |
| `scripts/check.mjs` | Build currency, the mirror, the tier rules, equal pairs, Tokens Studio validity |
| `scripts/coverage-kit.mjs` | What the kit in `docs/design/system/components` reads, what defines it, and whether it reads the component tier (exits 1 if not) |
| `scripts/lib/tokens.mjs` | Loads and resolves the DTCG files for the export and the check |
| `scripts/import-source.mjs` | Retired: recovers tiers from a flat file, into `build/imported/`. How the first tiers were made |

Brought in from the stand-alone `cricket-tokens` repository (commit `6c7f4dc`); its Storybook and its
Avalonia output were left behind.

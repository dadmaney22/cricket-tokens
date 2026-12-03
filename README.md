# Cricket tokens

The design-token pipeline of **Total Cricket**, a cricket management game, and the game's whole
component kit running on it in Storybook.

One **W3C DTCG** source in **three tiers**, built by **Style Dictionary 5** into the CSS the game's
interface loads, valid as a **Tokens Studio** project, and shown in **Storybook 10** with a control
for every prop and an interaction test for every interactive part.

```bash
npm run setup        # installs tokens/ and apps/storybook/
npm run storybook    # localhost:6006
```

This is a public copy of the pipeline as it ships in the game, synced from the game's repository
(`SOURCE.md` names the commit) and checked against it. The game's own screens stay in the game.

## The problem

The game has one design system and, until November 2026, had two consumers that shared no code: a
React kit, where the design is drawn, and an Avalonia desktop app, where it shipped. The design
system exported a flat file of colours and sizes named by role but holding raw values, and the app's
2,100-line XAML token file was kept in step with it by hand.

The first version of this repository (tag `v1`) recovered three tiers from that flat file, generated
both CSS and XAML from them, and reported where the hand-kept XAML had drifted. The game then moved
its interface to React on the generated CSS, the tiers became the hand-authored source, and the flat
file became an export of them. This version is that pipeline.

## How it builds

```
tokens/tokens/                W3C DTCG: primitive, semantic, component; $themes.json, $metadata.json
   │  tokens/scripts/build.mjs        Style Dictionary 5
   ▼
tokens/build/css/             primitives.css, tokens.css: what the game's page and this Storybook load
tokens/build/flat/            the design-system artifact's own tokens.json and tokens.css
tokens/build/js/              a flat map, and a type that makes a misspelt token name a compile error
   │
   ├─ npm run check           the build is current, the published kit is its export, the tiers hold
   ├─ npm run coverage        every variable the kit reads, and what defines it
   └─ npm run check:game      this copy, built afresh, against the CSS the game ships
```

### Token architecture

| Tier | Holds | Count | Read by |
|---|---|---|---|
| **Primitive** | What values exist: `core.color.mint.9`, `core.space.12`, `core.opacity.14` | 214 | The semantic tier only |
| **Semantic** | What a value is for: `color.accent`, `spacing.space-4`, `typography.title` | 329 | Pages, the kit, the component tier |
| **Component** | Which role a part plays: `button.danger.border` → `color.negative` | 139, for 9 atoms | The kit's variant rules, exclusively |

682 custom properties in all. Dark is the only theme; `$themes.json` makes the folder a Tokens
Studio project with one.

### Decisions worth reading

`tokens/README.md` has the full reasoning; the short version:

- **A semantic token holds references only.** A new value is a primitive step first. A colour at a
  strength is a palette step plus Tokens Studio's alpha modifier, and the alpha is itself a reference
  into `core.opacity`, so "13% accent" is two named decisions, not a hex.
- **Two semantic tokens with the same value must say why.** One is an alias of the other, or its
  `$description` states why they are kept apart. `npm run check` fails otherwise: 88 such pairs
  today, 31 aliases and 57 stated exceptions.
- **The component tier exists only where a part has variants.** A variant is a prop that picks
  between named looks (a Button's `variant`, a Tag's `tone`). Checkbox, Switch, Dot and the focus
  ring have one look and read semantic tokens directly. Applying that rule took the tier from 148
  tokens to 139: 31 dropped, 9 merged, 30 added for variants the old tier never named.
- **The kit cannot bypass the tier.** `npm run coverage` fails when a variant rule in the kit's
  stylesheet reads a semantic colour directly, when a component token is read by nothing, or when the
  kit reads a variable nothing defines. Today: 406 variables read, 394 generated, 0 undefined; 139
  of 139 component tokens read.
- **The tier ships inside the kit's stylesheet.** The design-system artifact compiles its variables
  from its flat `tokens.json`, which has no place for a component tier, so the export writes the tier
  as a block at the head of `bundle.css`, between markers. The check fails if the block and the
  export differ. (Until it did, every Button, Tag and Pip on the artifact's own page drew unstyled.)

### Against the game

`npm run check:game` builds `tokens/` here into a scratch folder and compares it, byte for byte,
with the game's committed `tokens/build/css`, then compares the DTCG source and the kit mirror file
by file. A different build fails it; a game that has moved on since the last sync is reported with
the files that changed. Without the game beside this repository it says so and passes, so a clone
of this repository alone still builds. The report is `reports/game-drift.md`, and Storybook shows it
under *Pipeline / Against the game*.

It replaces v1's drift report against the Avalonia XAML, which was deleted with that interface.

## The kit in Storybook

130 React components (21 atoms, 51 molecules, 52 organisms, 6 templates) run unedited on the
generated CSS, from `docs/design/system`. Stories are generated, not written:

- **Playground:** the part drawn from `args`, with every prop a control. Control types come from the
  part's `.d.ts`, parsed with the TypeScript compiler; starting values from its own preview page.
- **Preview:** the part's preview page, run inside a render function with a stand-in
  `ReactDOM.createRoot`, so the page needs no editing.
- **Interaction:** for 20 interactive parts, a play function that walks it by pointer and keyboard.
  `npm run test:stories` runs all 20 in headless Chromium: 150 assertions.

277 stories in all, each rendering without error. The toolbar's *Motion* switch sets the game's
reduced-motion setting, so each part's still form can be checked.

## Scripts

From the repository root:

| Command | Does |
|---|---|
| `npm run setup` | Install both packages |
| `npm run storybook` | Generate the kit stories and serve Storybook |
| `npm run build:tokens` | Rebuild `tokens/build` after editing a token |
| `npm run check` | Build currency, the kit mirror, the tier rules, equal pairs, Tokens Studio validity |
| `npm run coverage` | `tokens/build/kit-coverage.md`; fails if the kit bypasses the component tier |
| `npm run check:game [-- path]` | `reports/game-drift.md`: this copy against the game's repository |
| `npm run test:stories` | Build Storybook and run every interaction walk |
| `npm run build` | All the checks, then a static Storybook in `apps/storybook/storybook-static` |
| `npm run sync [-- path]` | Copy the pipeline, the kit and the Storybook across from the game |

`tokens/build` and `reports/` are committed, so the outputs can be read without installing anything.

## Layout

| Folder | What | From the game's |
|---|---|---|
| `tokens/` | The DTCG source, the Style Dictionary build and the checks | `tokens/` |
| `docs/design/system/` | The published kit: components, `bundle.css`, the flat tokens | `docs/design/system/` |
| `apps/storybook/` | Storybook and its story generators | `src/Cricket.Web/`, less the screens |
| `scripts/` | The sync and the check against the game | this repository's own |

The layout repeats the game's at the same depths, so every copied script runs with its paths
unchanged.

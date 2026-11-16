# Cricket tokens

The design-token pipeline for **Total Cricket**, a cricket management game with a desktop client
in C# / Avalonia and a design system prototyped for the web.

One **W3C DTCG** source in **three tiers**, built by **Style Dictionary 5** into CSS for the web
and XAML for the desktop app, loadable in **Tokens Studio**, and documented in **Storybook 10**.

```bash
npm install
npm run storybook        # build the tokens, then open the docs at localhost:6006
```

## The problem

The game has two consumers of one design system that share no code: a web kit, where the design is
drawn, and an Avalonia desktop app, where it ships. The design system exported a flat file of 92
colours and 150 sizes, named by role but holding raw values: the brand mint appeared as a hex in
four tokens and as an `rgba()` in six more, with nothing recording that they were one colour. The
app's 2,100-line `Tokens.axaml` was kept in step with it by hand.

## What this does

```
source/tokens.json               the design system's flat export
   │  scripts/import-source.mjs  recover the primitive tier, nest names, keep alpha as a modifier
   ▼
tokens/                          DTCG: primitive, semantic (×2 themes), component; $themes.json
   │  scripts/build.mjs          Style Dictionary, five custom transforms, an XAML format
   ▼
build/css/      build/avalonia/      build/js/
   │  scripts/compare-avalonia.mjs
   ▼
build/avalonia/drift-report.md   generated XAML against the app's hand-kept file
```

### Token architecture

| Tier | Holds | Count | Read by |
|---|---|---|---|
| **Primitive** | What values exist: `palette.mint.200`, `dimension.12`, `font-weight.semibold` | 148 | The semantic tier only |
| **Semantic** | What a value is for: `color.accent`, `space.4`, `typography.title` | 253 (92 of them colours, defined once per theme) | Pages and layout |
| **Component** | Which role a part plays: `button.danger.border` → `color.negative` | 148, for 13 atoms and the focus ring | Components, exclusively |

Themes are files, not modes: `color.dark.json` and `color.light.json` have identical paths, and
the build runs once per theme. Switching theme swaps the semantic tier; nothing above it changes.

### Decisions worth reading

- **Recovering primitives** (`import-source.mjs`). Each distinct colour becomes one palette entry.
  Families come from OKLCH hue, with band edges placed in the gaps between this palette's clusters.
  Steps come from OKLab lightness, so `200` means the same lightness in every family. A colour is
  neutral only when its chroma is low both absolutely and relative to its lightness, which keeps
  near-black tints (`#1a0b02`, the text on a warning fill) in their own hue.
- **Transparency is a modifier, not a colour.** `accent-subtle` is `{palette.mint.200}` plus
  Tokens Studio's `alpha: 0.13` modifier, so the relationship to the accent survives. A transitive
  transform applies it after resolution and writes `rgba()` for CSS and `#AARRGGBB` for XAML.
- **Names match both consumers exactly.** A name transform drops the `color` namespace and a
  trailing `default`, so tokens come out as `--surface-panel` and `SurfacePanel`, the names the kit
  and the app already use. The XAML format fails the build if two tokens generate one key.
- **XAML is a first-class output.** Padding becomes a `Thickness` in Avalonia's left-top-right-bottom
  order, the reverse of CSS. Radii become `CornerRadius`, weights `FontWeight`, sizes unitless
  doubles. Each theme becomes its own `ResourceDictionary` under `ThemeDictionaries`.
- **Warnings fail the build.** That caught the one real gap: CSS's `font` shorthand cannot carry
  letter-spacing, so tracking became a token of its own instead of being silently dropped.
- **CSS keeps its references.** `--button-primary-background: var(--accent)` and
  `--accent: var(--palette-mint-200)`: the tiers are visible in the browser inspector.

### The drift report

`npm run check` compares the generated XAML with the app's hand-maintained file, after folding an
`Opacity` attribute into the colour and normalising `Thickness` notation:

| | |
|---|---|
| Match | 227 |
| Match under a different name (`TeamPak` → `TeamColorPAK`) | 57 |
| Same value, different shape (a margin applied to one side) | 5 |
| **Differ** | **2** (`CrestSize` 62 vs 48; `PadCellGutter`) |
| Generated, not yet in the app | 32 |

So 284 of 323 semantic tokens could be taken over by the pipeline today. The two that differ are
decisions for the design owner, which is the point of finding them.

### The whole kit, on generated tokens

The game's component kit (116 React components and their stylesheet) is copied in unmodified by
`npm run sync-kit` and runs in Storybook on `build/css/` alone; its own `tokens.css` is never
loaded. Each component's preview page becomes a story without being edited: the preview script runs
inside a render function with a stand-in `createRoot`. All 128 stories render without error, in both
themes.

`npm run coverage` is the web side's equivalent of the drift report:

- **Every variable the kit reads is defined.** 198 in all: 178 generated, 19 declared by the kit's
  own stylesheet (motion, and weights under earlier names: the next candidates for the source),
  1 set inline. Names built at runtime (`"--ball-" + n`) are checked as a family.
- **Every component token agrees with the kit's CSS.** Each one written for a kit atom records the
  rule it stands for; the check reads that rule from `bundle.css` and confirms it uses the variable
  the token points at. 82 of 82 agree, and a deliberately broken token is caught by name.

### Where the component tier stops

13 of the 21 atoms have component tokens; the rest, and every molecule and organism, read semantic
tokens directly. A component tier earns its place where a part has variants or states to map onto
roles. Above the atoms it is token bloat: the kit reads custom properties about 1,500 times, and a
token for each would restate the CSS in JSON without recording a single decision.

## Tooling

| Tool | Role here |
|---|---|
| **W3C DTCG** | The source format: `$value`, `$type`, `$description`, references, `typography` composites |
| **Style Dictionary 5** | Reference resolution and the build; extended with name, colour, size and typography transforms and an Avalonia format |
| **Tokens Studio** | `tokens/$themes.json` and `$metadata.json` make the folder a Tokens Studio project: sync it from GitHub in the Figma plugin and the same tiers and themes appear. The alpha modifier is Tokens Studio's own. Padding uses its `spacing` type, because DTCG has no multi-side dimension |
| **Storybook 10** | Docs pages read the token source directly to show each value's chain of references in both themes. Three components rebuilt on the component tier, and the full 116-component kit running on the generated CSS |

## Scripts

| Command | Does |
|---|---|
| `npm run import [-- path]` | Re-import `source/tokens.json` (or copy a new export in first) |
| `npm run build:tokens` | Build every platform for both themes |
| `npm run sync-kit [-- path]` | Copy the component kit in and regenerate its stories (needs the game's repository) |
| `npm run check` | Write the drift report (needs the game's repository beside this one) |
| `npm run coverage` | Write the kit coverage report and check component tokens against the kit's CSS |
| `npm run storybook` | Build tokens and serve the docs |
| `npm run build` | Tokens, both reports and a static Storybook in `storybook-static/` |

`build/` is committed so the generated files can be read without installing anything.

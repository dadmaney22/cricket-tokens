// Builds the DTCG files under tokens/ into CSS custom properties, then exports the design
// system's flat files from the same source.
//
//   node scripts/build.mjs
//
//   build/css/primitives.css   the primitive tier: --core-color-mint-9, --core-space-12
//   build/css/tokens.css       the semantic and component tiers, referring into primitives.css
//   build/js/tokens.json       every semantic and component token, flat, resolved
//   build/js/token-names.d.ts  a TypeScript union of their names
//   build/flat/                the artifact's tokens.json and tokens.css (scripts/export-flat.mjs)
//
// The files under tokens/ are the source and are edited by hand (or in Tokens Studio). Nothing
// here reads the published design system: the flat files it publishes are generated, the
// opposite direction from scripts/import-source.mjs, which is kept only as the one-off tool that
// recovered the first tiers.
//
// Dark is the only theme (decision 10). No XAML is generated: the Avalonia app keeps its
// hand-kept Theme/Tokens.axaml until the React front end replaces it (X-35).

import StyleDictionary from 'style-dictionary';
import { fileHeader, outputReferencesTransformed } from 'style-dictionary/utils';
import { rmSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, MODIFY, load, resolver, parseColour } from './lib/tokens.mjs';
import { exportFlat } from './export-flat.mjs';

// The build's output folder, so check.mjs can build into a scratch folder and compare.
const OUT = process.argv[2] ?? join(ROOT, 'build');

const { byName } = load();
const resolve = resolver(byName);

const tierOf = (token) => token.filePath.replace(/\\/g, '/').match(/tokens\/(primitive|semantic|component)\//)[1];

// ---------------------------------------------------------------------------------------------
// Names
//
// They have to be the ones the kit already reads. A semantic token's key IS its CSS name
// (color.surface-panel is --surface-panel, spacing.space-4 is --space-4): the group only says
// which section of the artifact's file it belongs to. A typography composite is
// --typography-<role>, its data/display subgroup dropped. A primitive keeps its whole path under
// "core", so it can never collide with a semantic name (--core-color-mint-9). A component token
// is its path (--button-primary-background).

function cssName(token) {
  const tier = tierOf(token);
  if (tier === 'primitive') return token.path.join('-');
  if (tier === 'semantic') return token.path[0] === 'typography' ? `typography-${token.path.at(-1)}` : token.path.at(-1);
  return token.path.join('-');
}

StyleDictionary.registerTransform({
  name: 'name/cricket',
  type: 'name',
  transform: (token) => cssName(token),
});

// ---------------------------------------------------------------------------------------------
// Colour
//
// A semantic colour is a palette reference plus, sometimes, Tokens Studio's alpha modifier, whose
// value is itself a reference into the opacity scale ("the accent at {core.opacity.14}"). Style
// Dictionary resolves $value but not $extensions, so the modifier's reference is resolved here.
// The transform is transitive: it runs on the resolved palette hex and writes rgba().

const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0');

StyleDictionary.registerTransform({
  name: 'color/cricket/css',
  type: 'value',
  transitive: true,
  filter: (token) => token.$type === 'color',
  transform: (token) => {
    const c = parseColour(token.$value);
    const modify = token.$extensions?.[MODIFY]?.modify;
    const a = modify ? Number(resolve.resolveValue(modify.value)) : c.a;
    return a === 1 ? `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}` : `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
  },
});

// Typography in CSS: the font shorthand, without letter-spacing, which the shorthand cannot carry
// (the one role that is tracked, the label, sets --letter-spacing beside it).
StyleDictionary.registerTransform({
  name: 'typography/cricket/css',
  type: 'value',
  transitive: true,
  filter: (token) => token.$type === 'typography',
  transform: (token) => {
    const { fontWeight, fontSize, lineHeight, fontFamily } = token.$value;
    return `${fontWeight} ${fontSize}/${lineHeight} ${fontFamily}`;
  },
});

StyleDictionary.registerFormat({
  name: 'typescript/token-names',
  format: async ({ dictionary, file }) => {
    const header = await fileHeader({ file });
    const names = dictionary.allTokens.map((t) => `  | '${t.name}'`).join('\n');
    return `${header}export type TokenName =\n${names};\n`;
  },
});

function assertUniqueNames(tokens) {
  const seen = new Map();
  for (const t of tokens) {
    if (seen.has(t.name)) throw new Error(`Two tokens generate --${t.name}: ${seen.get(t.name)} and ${t.path.join('.')}`);
    seen.set(t.name, t.path.join('.'));
  }
}

StyleDictionary.registerFormat({
  name: 'css/cricket-unique',
  format: async (args) => {
    assertUniqueNames(args.dictionary.allTokens);
    const css = StyleDictionary.hooks.formats['css/variables'];
    return css(args);
  },
});

const isPrimitive = (t) => tierOf(t) === 'primitive';
const transforms = ['name/cricket', 'color/cricket/css', 'typography/cricket/css'];

const sd = new StyleDictionary({
  // Globs take forward slashes, even on Windows.
  source: ['primitive', 'semantic', 'component'].map((tier) => `${ROOT.replaceAll('\\', '/')}/tokens/${tier}/*.json`),
  log: { warnings: 'error', verbosity: 'verbose' },
  platforms: {
    css: {
      // The one warning here is "a reference points at a token filtered out of this file", which
      // is the design: tokens.css refers into primitives.css, and the two are loaded together.
      log: { warnings: 'disabled' },
      transforms,
      buildPath: `${join(OUT, 'css')}/`,
      files: [
        {
          destination: 'primitives.css',
          format: 'css/cricket-unique',
          filter: isPrimitive,
          options: { selector: ':root', fileHeader: () => ['Primitive tier: what values exist. Read only by the semantic tier, never by a component. Generated from tokens/: edit those.'] },
        },
        {
          destination: 'tokens.css',
          format: 'css/cricket-unique',
          filter: (t) => !isPrimitive(t),
          options: {
            selector: ':root',
            // var() references are kept so the tiers show in the inspector
            // (--button-primary-background -> --accent -> --core-color-mint-9), except where a
            // transform changed the value (an alpha), which a bare reference would silently drop.
            outputReferences: (token, opts) => outputReferencesTransformed(token, opts),
            fileHeader: () => ['Semantic and component tiers. Load after primitives.css. Generated from tokens/: edit those.'],
          },
        },
      ],
    },
    js: {
      // The same filtered-reference warning as the CSS: these files leave the primitives out, and
      // write resolved values, so a reference into the primitives is followed, never written.
      log: { warnings: 'disabled' },
      transforms,
      buildPath: `${join(OUT, 'js')}/`,
      files: [
        { destination: 'tokens.json', format: 'json/flat', filter: (t) => !isPrimitive(t) },
        { destination: 'token-names.d.ts', format: 'typescript/token-names', filter: (t) => !isPrimitive(t) },
      ],
    },
  },
});

rmSync(join(OUT, 'css'), { recursive: true, force: true });
rmSync(join(OUT, 'js'), { recursive: true, force: true });
await sd.buildAllPlatforms();
const flat = exportFlat(join(OUT, 'flat'));
console.log(`\nBuilt css and js, and the flat files (${flat.count} tokens) into ${OUT}`);

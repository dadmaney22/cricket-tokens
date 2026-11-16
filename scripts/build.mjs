// Builds the token source into every platform, once per theme.
//
//   node scripts/build.mjs
//
// One source, two consumers that share nothing else:
//   build/css/        custom properties for the web kit and Storybook
//   build/avalonia/   XAML resource dictionaries for the Avalonia desktop app
//   build/js/         a flat JSON map and a TypeScript union of every token name
//
// Style Dictionary does the reference resolution; this file adds what it does not know about:
// Tokens Studio's alpha modifier, the project's naming rules, and XAML as an output language.

import StyleDictionary from 'style-dictionary';
import { fileHeader, outputReferencesTransformed } from 'style-dictionary/utils';
import { mkdirSync, writeFileSync } from 'node:fs';

const THEMES = ['dark', 'light'];
const PRIMITIVE_SETS = ['palette', 'dimension', 'font-weight'];
const isPrimitive = (token) => PRIMITIVE_SETS.includes(token.path[0]);

// ---------------------------------------------------------------------------------------------
// Names
//
// The generated names have to be the ones both consumers already use: --surface-panel in the kit,
// SurfacePanel in the app. So the "color" namespace is dropped (it exists in the tree only to keep
// colours apart from dimensions), and so is a trailing "default", which the importer adds where a
// token and a group share a name (text.on.accent.default is --text-on-accent).

function segments(token) {
  let path = token.path;
  if (path[0] === 'color') path = path.slice(1);
  if (path.length > 1 && path.at(-1) === 'default') path = path.slice(0, -1);
  return path.flatMap((s) => s.split('-'));
}

StyleDictionary.registerTransform({
  name: 'name/cricket/kebab',
  type: 'name',
  transform: (token) => segments(token).join('-').toLowerCase(),
});

StyleDictionary.registerTransform({
  name: 'name/cricket/pascal',
  type: 'name',
  transform: (token) => segments(token).map((s) => s[0].toUpperCase() + s.slice(1)).join(''),
});

// ---------------------------------------------------------------------------------------------
// Colour
//
// A semantic colour is a reference to a palette entry plus, sometimes, Tokens Studio's alpha
// modifier ("the accent at 13%"). The transform is transitive, so it runs after the reference is
// resolved: it sees the palette's hex, applies the alpha, and writes the platform's own notation.
// A token that points at another semantic token receives that token's already-transformed value,
// so the parser below also reads rgba() and #AARRGGBB.

function parseColour(value) {
  let m;
  if ((m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(value))) {
    const n = parseInt(m[1], 16);
    return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255, a: m[2] ? parseInt(m[2], 16) / 255 : 1 };
  }
  if ((m = /^rgba?\(([^)]+)\)$/.exec(value))) {
    const [r, g, b, a = 1] = m[1].split(',').map((s) => +s.trim());
    return { r, g, b, a };
  }
  throw new Error(`Not a colour: ${value}`);
}

const alphaOf = (token) => {
  const modify = token.$extensions?.['studio.tokens']?.modify;
  if (!modify) return null;
  if (modify.type !== 'alpha') throw new Error(`${token.name}: only the alpha modifier is supported, not ${modify.type}`);
  return +modify.value;
};

const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0');
const round = (n) => Math.round(n * 1000) / 1000;

StyleDictionary.registerTransform({
  name: 'color/cricket/css',
  type: 'value',
  transitive: true,
  filter: (token) => token.$type === 'color',
  transform: (token) => {
    const c = parseColour(token.$value);
    const a = alphaOf(token) ?? c.a;
    return a === 1 ? `#${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}` : `rgba(${c.r}, ${c.g}, ${c.b}, ${round(a)})`;
  },
});

// XAML colours are #AARRGGBB: alpha first, the reverse of CSS's eight-digit hex.
StyleDictionary.registerTransform({
  name: 'color/cricket/xaml',
  type: 'value',
  transitive: true,
  filter: (token) => token.$type === 'color',
  transform: (token) => {
    const c = parseColour(token.$value);
    const a = alphaOf(token) ?? c.a;
    const rgb = `${hex2(c.r)}${hex2(c.g)}${hex2(c.b)}`.toUpperCase();
    return a === 1 ? `#${rgb}` : `#${hex2(a * 255).toUpperCase()}${rgb}`;
  },
});

// ---------------------------------------------------------------------------------------------
// Typography in CSS
//
// Style Dictionary's own shorthand transform warns, correctly, that letter-spacing has no place in
// the CSS font shorthand. This one writes the shorthand without it on purpose: tracking is its own
// token (--letter-spacing-label), set beside the font by the one style that needs it.

StyleDictionary.registerTransform({
  name: 'typography/cricket/css',
  type: 'value',
  transitive: true,
  filter: (token) => token.$type === 'typography',
  transform: (token) => {
    const { fontWeight, fontSize, lineHeight, fontFamily } = token.$value;
    // An array when the family is a literal, a string when it came through fontFamily/css already.
    const family = Array.isArray(fontFamily)
      ? fontFamily.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(', ')
      : fontFamily;
    return `${fontWeight} ${fontSize}/${lineHeight} ${family}`;
  },
});

// ---------------------------------------------------------------------------------------------
// Dimensions in XAML
//
// Avalonia has no units: a length is a device-independent double. A CSS padding shorthand
// ("6px 12px": top/bottom, left/right) becomes a Thickness, whose order is left,top,right,bottom.
// Getting that order wrong swaps every control's vertical and horizontal padding, silently.

const unitless = (v) => String(v).replace(/px$/, '');

function thickness(css) {
  const p = String(css).trim().split(/\s+/).map(unitless);
  const [t, r = t, b = t, l = r] = p;
  if (t === r && r === b && b === l) return t;
  if (t === b && l === r) return `${l},${t}`;
  return `${l},${t},${r},${b}`;
}

StyleDictionary.registerTransform({
  name: 'size/cricket/xaml',
  type: 'value',
  transitive: true,
  filter: (token) => ['dimension', 'spacing'].includes(token.$type),
  transform: (token) => (token.$type === 'spacing' ? thickness(token.$value) : unitless(token.$value)),
});

// ---------------------------------------------------------------------------------------------
// The XAML format
//
// Each theme becomes its own ResourceDictionary of brushes, and everything theme-independent goes
// into one shared dictionary. Tokens.axaml merges them, with the two theme files under
// ThemeDictionaries, so Avalonia swaps the brushes when the theme variant changes and a view that
// reaches them with DynamicResource follows.

const FONT_WEIGHT = { 100: 'Thin', 200: 'ExtraLight', 300: 'Light', 400: 'Normal', 500: 'Medium', 600: 'SemiBold', 700: 'Bold', 800: 'ExtraBold', 900: 'Black' };
const escapeXml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/--/g, '-');

function xamlElement(token) {
  const key = token.name;
  const v = token.$value;
  switch (token.$type) {
    case 'color': return `<SolidColorBrush x:Key="${key}" Color="${v}" />`;
    case 'spacing': return `<Thickness x:Key="${key}">${v}</Thickness>`;
    case 'number': return `<x:Double x:Key="${key}">${v}</x:Double>`;
    case 'fontWeight': return `<FontWeight x:Key="${key}">${FONT_WEIGHT[v]}</FontWeight>`;
    case 'fontFamily': return `<FontFamily x:Key="${key}">${escapeXml([].concat(v).join(', '))}</FontFamily>`;
    case 'dimension':
      return /radius/i.test(key)
        ? `<CornerRadius x:Key="${key}">${v}</CornerRadius>`
        : `<x:Double x:Key="${key}">${v}</x:Double>`;
    default: return null; // typography composites and untyped literals (50%, 62ch) have no XAML form
  }
}

function assertUniqueNames(tokens) {
  const seen = new Map();
  for (const t of tokens) {
    if (seen.has(t.name)) throw new Error(`Two tokens generate ${t.name}: ${seen.get(t.name)} and ${t.path.join('.')}`);
    seen.set(t.name, t.path.join('.'));
  }
}

StyleDictionary.registerFormat({
  name: 'avalonia/resource-dictionary',
  format: async ({ dictionary, file }) => {
    assertUniqueNames(dictionary.allTokens);
    const header = (await fileHeader({ file, commentStyle: 'xml' })).trim();
    const body = dictionary.allTokens.map((t) => {
      const el = xamlElement(t);
      if (!el) return null;
      const note = t.$description ? `    <!-- ${escapeXml(t.$description.split(/(?<=\.)\s/)[0])} -->\n` : '';
      return `${note}    ${el}`;
    }).filter(Boolean).join('\n');
    return `${header}
<ResourceDictionary xmlns="https://github.com/avaloniaui"
                    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
${body}
</ResourceDictionary>
`;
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

// ---------------------------------------------------------------------------------------------
// One build per theme. The primitives are identical in both, so they are written once, from the
// first theme, and every themed file refers to them.

const themeConfig = (theme) => ({
  source: [
    'tokens/primitive/**/*.json',
    'tokens/semantic/dimension.json',
    'tokens/semantic/typography.json',
    `tokens/semantic/color.${theme}.json`,
    'tokens/component/**/*.json',
  ],
  log: { warnings: 'error', verbosity: 'verbose' },
  platforms: {
    css: {
      // Every other platform fails the build on any warning. Here the one warning is "a
      // reference points at a token filtered out of this file", which is the design: themed
      // files refer into primitives.css. Anything else that goes wrong in CSS shows up in the
      // other platforms too, since they read the same tokens.
      log: { warnings: 'disabled' },
      transforms: ['name/cricket/kebab', 'color/cricket/css', 'fontFamily/css', 'typography/cricket/css'],
      buildPath: 'build/css/',
      files: [
        ...(theme === THEMES[0] ? [{
          destination: 'primitives.css',
          format: 'css/variables',
          filter: isPrimitive,
          options: { selector: ':root', fileHeader: () => ['Primitive tier: raw values. Read only by the semantic tier, never by a component.'] },
        }] : []),
        {
          destination: `${theme}.css`,
          format: 'css/variables',
          filter: (t) => !isPrimitive(t),
          options: {
            selector: theme === THEMES[0] ? `:root, [data-theme="${theme}"]` : `[data-theme="${theme}"]`,
            // Keep var() references in the output so the tiers are visible in the browser's
            // inspector (--button-primary-background → --accent → --palette-mint-200), except
            // where a transform changed the value (an alpha modifier), which a bare reference
            // would silently drop. References into primitives.css are kept on purpose: the two
            // files are loaded together, which is why outputReferencesFilter is not used here.
            outputReferences: (token, opts) => outputReferencesTransformed(token, opts),
            fileHeader: () => [`Semantic and component tiers, ${theme} theme.`],
          },
        },
      ],
    },
    avalonia: {
      transforms: ['name/cricket/pascal', 'color/cricket/xaml', 'size/cricket/xaml'],
      buildPath: 'build/avalonia/',
      files: [
        {
          destination: `Theme.${theme}.axaml`,
          format: 'avalonia/resource-dictionary',
          filter: (t) => !isPrimitive(t) && t.$type === 'color',
          options: { fileHeader: () => [`Brushes for the ${theme} theme. Generated: edit tokens/, not this file.`] },
        },
        ...(theme === THEMES[0] ? [{
          destination: 'Resources.axaml',
          format: 'avalonia/resource-dictionary',
          filter: (t) => !isPrimitive(t) && t.$type !== 'color',
          options: { fileHeader: () => ['Sizes, spacing, radii, fonts: everything that does not change with the theme. Generated.'] },
        }] : []),
      ],
    },
    js: {
      transforms: ['name/cricket/kebab', 'color/cricket/css', 'fontFamily/css', 'typography/cricket/css'],
      buildPath: 'build/js/',
      files: [
        { destination: `tokens.${theme}.json`, format: 'json/flat', filter: (t) => !isPrimitive(t) },
        ...(theme === THEMES[0] ? [{ destination: 'token-names.d.ts', format: 'typescript/token-names', filter: (t) => !isPrimitive(t) }] : []),
      ],
    },
  },
});

for (const theme of THEMES) {
  const sd = new StyleDictionary(themeConfig(theme));
  await sd.buildAllPlatforms();
}

// The entry point the app merges. Hand-shaped rather than a Style Dictionary format, because it
// holds no tokens: it only says which generated file is which theme.
mkdirSync('build/avalonia', { recursive: true });
writeFileSync('build/avalonia/Tokens.axaml', `<!-- Generated by scripts/build.mjs. Merge this one file into App.axaml. -->
<ResourceDictionary xmlns="https://github.com/avaloniaui"
                    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
    <ResourceDictionary.MergedDictionaries>
        <ResourceInclude Source="Resources.axaml" />
    </ResourceDictionary.MergedDictionaries>
    <ResourceDictionary.ThemeDictionaries>
${THEMES.map((t) => `        <ResourceInclude x:Key="${t[0].toUpperCase() + t.slice(1)}" Source="Theme.${t}.axaml" />`).join('\n')}
    </ResourceDictionary.ThemeDictionaries>
</ResourceDictionary>
`);
console.log('\nBuilt css, avalonia and js for', THEMES.join(' and '));

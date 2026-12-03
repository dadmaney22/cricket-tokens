// RETIRED as a step of the build (K6, 2026-11-17). Kept as a one-off tool: it recovers DTCG tiers
// from a flat tokens.json, which is how the first version of tokens/ was made. The files under
// tokens/ are now authored by hand and the flat file is generated from them (export-flat.mjs), so
// this script never writes into tokens/: its output goes to build/imported/, to be read and
// compared, not built.
//
//   node scripts/import-source.mjs [path/to/tokens.json] [out-folder]
//
// What follows is the original description.
//
// Turns the design system's flat export (source/tokens.json) into a W3C DTCG token source in
// three tiers.
// The source names what each value is FOR (surface-panel, text-muted) but stores raw values, so
// the same mint appears as a hex in four places and as an rgba in six more. That is a semantic
// tier with no primitive tier under it. This script recovers the primitives: every distinct
// colour becomes one palette entry, and every semantic token becomes a reference to it, with any
// transparency carried as a modifier rather than baked into a new colour.
//
// Component tokens (tokens/component/) are written by hand and are not touched here.

import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// Reads the mirror of the published design system in place; nothing is copied into this folder.
const sourcePath = process.argv[2] ?? join(root, '../docs/design/system/tokens.json');
const source = JSON.parse(readFileSync(sourcePath, 'utf8'));

// Tokens Studio's own modifier, so the files load in the Figma plugin with transparency intact.
// Style Dictionary does not know it; scripts/build.mjs registers a transform that applies it.
const MODIFY = 'studio.tokens';

// ---------------------------------------------------------------------------------------------
// Text clean-up. Some usage notes in the export were saved as UTF-8 and read back as
// Windows-1252 ("atom’s" became "atomâ€™s"). Reverse that, or the mojibake ships into every
// generated file's comments.

const CP1252 = { 0x20ac: 0x80, 0x201a: 0x82, 0x0192: 0x83, 0x201e: 0x84, 0x2026: 0x85, 0x2020: 0x86,
  0x2021: 0x87, 0x02c6: 0x88, 0x2030: 0x89, 0x0160: 0x8a, 0x2039: 0x8b, 0x0152: 0x8c, 0x017d: 0x8e,
  0x2018: 0x91, 0x2019: 0x92, 0x201c: 0x93, 0x201d: 0x94, 0x2022: 0x95, 0x2013: 0x96, 0x2014: 0x97,
  0x02dc: 0x98, 0x2122: 0x99, 0x0161: 0x9a, 0x203a: 0x9b, 0x0153: 0x9c, 0x017e: 0x9e, 0x0178: 0x9f };

function unmangle(text) {
  if (!text || !/[Â-ô][\u0080-⃿]/.test(text)) return text;
  const bytes = [];
  for (const ch of text) {
    const c = ch.codePointAt(0);
    if (c < 0x100) bytes.push(c);
    else if (CP1252[c] !== undefined) bytes.push(CP1252[c]);
    else return text; // a genuine non-Latin character: not mojibake, leave it alone
  }
  const decoded = Buffer.from(bytes).toString('utf8');
  return decoded.includes('�') ? text : decoded;
}

// ---------------------------------------------------------------------------------------------
// Names. The source is kebab-case and flat; DTCG is a tree. "text-on-accent" and
// "text-on-accent-muted" both exist, so text.on.accent must be a token AND a group, which DTCG
// forbids. The token moves to a "default" child, and the name transforms drop "default" again,
// so the generated names (--text-on-accent, TextOnAccent) are exactly what the kit and the app
// already use.

function nest(names) {
  const paths = new Map(names.map((n) => [n, n.split('-')]));
  const groups = new Set();
  for (const p of paths.values()) for (let i = 1; i < p.length; i++) groups.add(p.slice(0, i).join('.'));
  for (const [n, p] of paths) if (groups.has(p.join('.'))) paths.set(n, [...p, 'default']);
  return paths;
}

function put(tree, path, token) {
  let node = tree;
  for (const seg of path.slice(0, -1)) node = node[seg] ??= {};
  node[path.at(-1)] = token;
}

// ---------------------------------------------------------------------------------------------
// Colour.

function parseColour(v) {
  let m;
  if ((m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(v))) {
    const n = parseInt(m[1], 16);
    return { rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255], alpha: m[2] ? parseInt(m[2], 16) / 255 : 1 };
  }
  if ((m = /^rgba?\(([^)]+)\)$/.exec(v))) {
    const [r, g, b, a = '1'] = m[1].split(',').map((s) => s.trim());
    return { rgb: [+r, +g, +b], alpha: +a };
  }
  throw new Error(`Unreadable colour: ${v}`);
}

const hex = ([r, g, b]) => '#' + [r, g, b].map((c) => c.toString(16).padStart(2, '0')).join('');

// OKLab lightness and hue: perceptual, so a step number means the same lightness in every family.
function oklch([r, g, b]) {
  const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { L, C: Math.hypot(a, bb), h: ((Math.atan2(bb, a) * 180) / Math.PI + 360) % 360 };
}

// Hue families, in OKLCH degrees, read off this palette rather than a colour wheel: the bands sit
// in the gaps between clusters, so no family is split down the middle.
//
// A colour is neutral when it has little chroma in absolute terms AND relative to its lightness.
// The relative test matters at the dark end, where chroma is compressed: #1a0b02 (the text on a
// warning fill) has the chroma of a grey but is plainly a dark orange, while #2b3b47 has more
// chroma and is plainly a slate. Every grey in this system leans blue, so the neutrals are one
// family.
const CHROMA_FLOOR = 0.035;
const RELATIVE_FLOOR = 0.12;
const FAMILIES = [
  [30, 'red'], [50, 'vermilion'], [70, 'orange'],
  [100, (C) => (C < 0.08 ? 'sand' : 'gold')], // sand: the drawn pitch, a gold with the colour out of it
  [115, 'yellow'],
  [135, (C) => (C > 0.1 ? 'lime' : 'olive')],
  [150, 'sage'], [180, 'mint'], [215, 'teal'], [247, 'sky'], [280, 'blue'],
  [330, 'violet'], [355, 'pink'], [360, 'red'],
];

function family(rgb) {
  const key = hex(rgb);
  if (key === '#ffffff') return 'white';
  if (key === '#000000') return 'black';
  const { L, C, h } = oklch(rgb);
  if (C < CHROMA_FLOOR && C / L < RELATIVE_FLOOR) return 'slate';
  const name = FAMILIES.find(([max]) => h < max)[1];
  return typeof name === 'function' ? name(C) : name;
}

const themes = source.color.themes.map((t) => t.id); // ['dark', 'light']
const colourTokens = source.color.tokens;
const colourByName = new Map(colourTokens.map((t) => [t.name, t]));

// Every distinct rgb, whatever its alpha, becomes one primitive.
const distinct = new Map();
for (const t of colourTokens) {
  if (typeof t.value === 'string') continue; // an alias to another semantic token
  for (const v of Object.values(t.value)) {
    const { rgb } = parseColour(v);
    distinct.set(hex(rgb), rgb);
  }
}

// Step numbers: 0 is white, 1000 is black, by OKLab lightness. Within a family two colours can
// land on the same step; the later one takes the nearest free multiple of 10, so the order of the
// numbers always matches the order of the lightness.
const palette = {};
const primitiveOf = new Map();
const byFamily = Object.groupBy([...distinct.values()], family);
for (const [fam, colours] of Object.entries(byFamily).sort()) {
  if (fam === 'white' || fam === 'black') {
    palette[fam] = { $value: hex(colours[0]), $type: 'color' };
    primitiveOf.set(hex(colours[0]), `palette.${fam}`);
    continue;
  }
  let last = 0;
  palette[fam] = {};
  for (const rgb of colours.sort((a, b) => oklch(b).L - oklch(a).L)) {
    const ideal = (1 - oklch(rgb).L) * 1000;
    let step = Math.min(950, Math.max(50, Math.round(ideal / 50) * 50));
    if (step <= last) step = last + 10;
    if (step >= 1000) throw new Error(`${fam} has too many dark colours to number`);
    last = step;
    palette[fam][step] = { $value: hex(rgb), $type: 'color' };
    primitiveOf.set(hex(rgb), `palette.${fam}.${step}`);
  }
}

// The source never names "nothing", but a bordered button's fill is exactly that, and a component
// token must point at something rather than hold a literal.
palette.transparent = { $value: '#00000000', $type: 'color', $description: 'No fill. For a component whose look is its outline alone.' };

// Semantic colour, one file per theme with identical paths. A token the source gives only a
// dark value inherits it in light, as the source's own notes say ("the light theme inherits").
const colourPaths = nest(colourTokens.map((t) => t.name));
const semanticColour = Object.fromEntries(themes.map((th) => [th, {}]));

for (const t of colourTokens) {
  const path = ['color', ...colourPaths.get(t.name)];
  const description = unmangle(t.usage);
  for (const th of themes) {
    let token;
    if (typeof t.value === 'string') {
      // "{accent}": a semantic token pointing at another semantic token, kept as a reference so
      // the grade ramp follows the accent if the accent ever moves.
      const target = t.value.slice(1, -1);
      if (!colourByName.has(target)) throw new Error(`${t.name} points at unknown ${target}`);
      token = { $value: `{color.${colourPaths.get(target).join('.')}}` };
    } else {
      const raw = t.value[th] ?? t.value.dark;
      const { rgb, alpha } = parseColour(raw);
      token = { $value: `{${primitiveOf.get(hex(rgb))}}` };
      if (alpha < 1) {
        token.$extensions = { [MODIFY]: { modify: { type: 'alpha', value: +alpha.toFixed(3), space: 'srgb' } } };
      }
      if (th !== 'dark' && t.value[th] === undefined) {
        token.$extensions = { ...token.$extensions, 'cricket.tokens': { inheritsDark: true } };
      }
    }
    put(semanticColour[th], path, { $type: 'color', ...token, ...(description && { $description: description }) });
  }
}

// ---------------------------------------------------------------------------------------------
// Dimensions. Every pixel value in the system becomes one primitive on a single scale
// (dimension.12 is 12px), and the named tokens (space-4, radius-medium, pad-control) refer to it.
// Seeing the scale whole is the point: it shows the 4px grid and every step that leaves it.

const dimension = {};
const pxKey = (n) => String(n).replace('.', 'p'); // DTCG names cannot contain "."
function px(value) {
  const m = /^(-?\d+(?:\.\d+)?)px$/.exec(value);
  if (!m) return null;
  const n = +m[1];
  dimension[pxKey(n)] = { $value: `${n}px`, $type: 'dimension' };
  return `{dimension.${pxKey(n)}}`;
}

const semanticDimension = {};
const dimensionTokens = [];
for (const group of ['spacing', 'radius', 'padding', 'margin', 'size', 'layout', 'opacity']) {
  for (const t of source[group].tokens) dimensionTokens.push({ ...t, group });
}

// Typography: each style's size and line height become dimension tokens of their own
// (font-title, line-height-title) so a platform without composite text styles can still use them.
const typeStyles = source.type.groups.flatMap((g) => g.styles.map((s) => ({ ...s, family: g.family })));
for (const s of typeStyles) {
  dimensionTokens.push({ name: `font-${s.name}`, value: s.fontSize, usage: unmangle(s.usage), group: 'font-size' });
  dimensionTokens.push({ name: `line-height-${s.name}`, value: s.lineHeight, usage: `Line height of the ${s.name} style.`, group: 'line-height' });
  // Tracking gets its own token because CSS's font shorthand cannot carry it: a style that needs
  // it (the uppercase micro label) sets letter-spacing separately, and must be able to name it.
  if (s.letterSpacing) {
    dimensionTokens.push({ name: `letter-spacing-${s.name}`, value: s.letterSpacing, usage: `Tracking of the ${s.name} style.`, group: 'letter-spacing' });
  }
}
for (const [name, value] of Object.entries(source.type.families)) {
  dimensionTokens.push({ name: `font-${name}`, value, group: 'font-family' });
}

const dimensionPaths = nest(dimensionTokens.map((t) => t.name));
for (const t of dimensionTokens) {
  const path = dimensionPaths.get(t.name);
  const description = unmangle(t.usage);
  let token;
  if (t.group === 'opacity') {
    token = { $value: +t.value, $type: 'number' };
  } else if (t.group === 'font-family') {
    token = { $value: t.value.split(',').map((f) => f.trim().replace(/^"|"$/g, '')), $type: 'fontFamily' };
  } else if (t.group === 'padding') {
    // A CSS padding shorthand has no DTCG type. Tokens Studio's "spacing" type is the
    // multi-value one; each part is still a reference into the dimension scale.
    const parts = String(t.value).split(/\s+/).map((p) => (p === '0' ? '{dimension.0}' : px(p)));
    if (String(t.value).split(/\s+/).includes('0')) dimension['0'] = { $value: '0px', $type: 'dimension' };
    if (parts.includes(null)) throw new Error(`Unreadable padding ${t.name}: ${t.value}`);
    token = { $value: parts.join(' '), $type: 'spacing' };
  } else {
    const ref = px(t.value);
    // 50%, 62ch: not on the pixel scale and not a DTCG dimension, so they stay literal and untyped.
    token = ref ? { $value: ref, $type: 'dimension' } : { $value: t.value };
  }
  put(semanticDimension, path, { ...token, ...(description && { $description: description }) });
}

// Font weights are primitives too: four of them, named for what a typesetter calls them.
const fontWeight = { regular: 400, medium: 500, semibold: 600, bold: 700 };
const weightPrimitive = Object.fromEntries(Object.entries(fontWeight).map(([k, v]) => [k, { $value: v, $type: 'fontWeight' }]));
const weightName = Object.fromEntries(Object.entries(fontWeight).map(([k, v]) => [v, k]));

// Composite typography tokens, entirely references.
const typography = {};
for (const s of typeStyles) {
  const p = (name) => `{${dimensionPaths.get(name).join('.')}}`;
  put(typography, ['typography', ...s.name.split('-')], {
    $type: 'typography',
    $value: {
      fontFamily: p(`font-${s.family}`),
      fontSize: p(`font-${s.name}`),
      lineHeight: p(`line-height-${s.name}`),
      fontWeight: `{font-weight.${weightName[s.fontWeight]}}`,
      letterSpacing: s.letterSpacing ? p(`letter-spacing-${s.name}`) : '0px',
    },
    ...(s.usage && { $description: unmangle(s.usage) }),
  });
}

// ---------------------------------------------------------------------------------------------
// Write.

const sortKeys = (o) => {
  if (Array.isArray(o) || typeof o !== 'object' || o === null) return o;
  const keys = Object.keys(o);
  // Numeric steps sort numerically (50, 100, 950), names alphabetically, $-keys first.
  const num = (k) => parseFloat(k.replace('p', '.'));
  keys.sort((a, b) => {
    const da = a[0] === '$', db = b[0] === '$';
    if (da !== db) return da ? -1 : 1;
    if (/^\d/.test(a) && /^\d/.test(b)) return num(a) - num(b);
    return a.localeCompare(b);
  });
  return Object.fromEntries(keys.map((k) => [k, sortKeys(o[k])]));
};

const OUT = process.argv[3] ?? join(root, 'build', 'imported');

function write(rel, data) {
  const file = join(OUT, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(sortKeys(data), null, 2) + '\n');
}

write('primitive/palette.json', { palette });
write('primitive/dimension.json', { dimension });
write('primitive/font-weight.json', { 'font-weight': weightPrimitive });
for (const th of themes) write(`semantic/color.${th}.json`, semanticColour[th]);
write('semantic/dimension.json', semanticDimension);
write('semantic/typography.json', typography);

// Tokens Studio reads these two to know the set order and the themes.
const sets = ['primitive/palette', 'primitive/dimension', 'primitive/font-weight',
  'semantic/dimension', 'semantic/typography', ...themes.map((t) => `semantic/color.${t}`),
  // Component sets are hand-written, so they are listed from the folder rather than named here.
  ...readdirSync(join(root, 'tokens', 'component')).filter((f) => f.endsWith('.json')).sort().map((f) => `component/${f.slice(0, -5)}`)];
writeFileSync(join(OUT, '$metadata.json'), JSON.stringify({ tokenSetOrder: sets }, null, 2) + '\n');
writeFileSync(join(OUT, '$themes.json'), JSON.stringify(themes.map((th) => ({
  id: th,
  name: th[0].toUpperCase() + th.slice(1),
  selectedTokenSets: Object.fromEntries(sets.map((s) => [s,
    s.startsWith('primitive/') ? 'source'
      : s.startsWith('semantic/color.') ? (s === `semantic/color.${th}` ? 'enabled' : 'disabled')
        : 'enabled'])),
})), null, 2) + '\n');

const count = (o) => (o && typeof o === 'object' ? ('$value' in o ? 1 : Object.values(o).reduce((n, v) => n + count(v), 0)) : 0);
console.log(`palette        ${count(palette)} colours in ${Object.keys(palette).length} families`);
console.log(`dimension      ${count(dimension)} steps`);
console.log(`semantic color ${count(semanticColour.dark)} per theme (${themes.join(', ')})`);
console.log(`semantic other ${count(semanticDimension)} dimensions, fonts and numbers`);
console.log(`typography     ${count(typography)} composite styles`);

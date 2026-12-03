// Reads the DTCG files under tokens/ and resolves them, without Style Dictionary.
//
// export-flat.mjs and check.mjs need the tokens as the artifact sees them: every reference
// followed to a value, the semantic tier in the order it is written, and the alpha modifier
// applied. Style Dictionary does all of that too, but it sorts, renames and transforms on the way,
// and the artifact's flat file has to come out in its own order with its own spelling. Resolving
// here keeps the export independent of the CSS build, so a fault in one cannot hide in the other.

import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const SOURCE = join(ROOT, 'tokens');
export const MIRROR = join(ROOT, '..', 'docs', 'design', 'system');

export const TIERS = ['primitive', 'semantic', 'component'];

// Tokens Studio's alpha modifier, whose value is a reference into the opacity scale.
export const MODIFY = 'studio.tokens';

const isToken = (node) => node && typeof node === 'object' && '$value' in node;

/** Every token of one file, in the order written, with its path and the file it came from. */
function walk(node, path, file, tier, out, inherited) {
  const type = node.$type ?? inherited;
  if (isToken(node)) {
    out.push({ path, name: path.join('.'), file, tier, type, token: node });
    return;
  }
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$')) continue;
    walk(v, [...path, k], file, tier, out, type);
  }
}

/** Reads the three tiers. Set order is $metadata.json's, which is also Tokens Studio's. */
export function load() {
  const order = JSON.parse(readFileSync(join(SOURCE, '$metadata.json'), 'utf8')).tokenSetOrder;
  const onDisk = TIERS.flatMap((tier) => readdirSync(join(SOURCE, tier))
    .filter((f) => f.endsWith('.json')).map((f) => `${tier}/${f.slice(0, -5)}`));
  const missing = onDisk.filter((s) => !order.includes(s));
  const stale = order.filter((s) => !onDisk.includes(s));
  if (missing.length || stale.length) {
    throw new Error(`$metadata.json disagrees with the folder: not listed ${missing.join(', ') || 'none'}; listed but absent ${stale.join(', ') || 'none'}`);
  }
  const files = {};
  const tokens = [];
  for (const set of order) {
    const json = JSON.parse(readFileSync(join(SOURCE, `${set}.json`), 'utf8'));
    files[set] = json;
    walk(json, [], set, set.split('/')[0], tokens, undefined);
  }
  const byName = new Map();
  for (const t of tokens) {
    if (byName.has(t.name)) throw new Error(`${t.name} is defined twice: ${byName.get(t.name).file} and ${t.file}`);
    byName.set(t.name, t);
  }
  return { order, files, tokens, byName };
}

const REF = /\{([^{}]+)\}/g;

/** The references a token makes, from its value and from its alpha modifier. */
export function referencesOf(t) {
  const refs = [];
  const scan = (v) => {
    if (typeof v === 'string') for (const m of v.matchAll(REF)) refs.push(m[1]);
    else if (v && typeof v === 'object') Object.values(v).forEach(scan);
  };
  scan(t.token.$value);
  const alpha = t.token.$extensions?.[MODIFY]?.modify?.value;
  if (alpha !== undefined) scan(alpha);
  return refs;
}

/** True when the value is one reference and nothing else: "{color.accent}". */
export const isAlias = (v) => typeof v === 'string' && /^\{[^{}]+\}$/.test(v);

export function resolver(byName) {
  const cache = new Map();
  const stack = [];
  function value(name) {
    if (cache.has(name)) return cache.get(name);
    const t = byName.get(name);
    if (!t) throw new Error(`Unknown reference {${name}}${stack.length ? ` from ${stack.at(-1)}` : ''}`);
    if (stack.includes(name)) throw new Error(`Circular reference: ${[...stack, name].join(' -> ')}`);
    stack.push(name);
    let v = resolveValue(t.token.$value);
    const modify = t.token.$extensions?.[MODIFY]?.modify;
    if (modify) {
      if (modify.type !== 'alpha') throw new Error(`${name}: only the alpha modifier is supported`);
      const a = Number(resolveValue(modify.value));
      v = withAlpha(v, a);
    }
    stack.pop();
    cache.set(name, v);
    return v;
  }
  function resolveValue(v) {
    if (typeof v === 'string') {
      if (isAlias(v)) return value(v.slice(1, -1));
      return v.replace(REF, (_, n) => String(value(n)));
    }
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, resolveValue(x)]));
    }
    return v;
  }
  return { value, resolveValue };
}

// ---------------------------------------------------------------------------------------------
// Colour

export function parseColour(value) {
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

const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0');

/**
 * A colour at an opacity, written the way the artifact's file has always written one:
 * rgba() with the opacity as authored (0.14, 0.5). The primitive must be opaque: an alpha is
 * applied once, never stacked.
 */
export function withAlpha(colour, a) {
  const c = parseColour(colour);
  if (c.a !== 1) throw new Error(`An alpha applied to a colour that already has one: ${colour}`);
  if (!(a > 0 && a < 1)) throw new Error(`Opacity out of range: ${a}`);
  return `rgba(${c.r}, ${c.g}, ${c.b}, ${a})`;
}

export const hex = ({ r, g, b }) => `#${hex2(r)}${hex2(g)}${hex2(b)}`;

// OKLab, for telling colours apart the way the review did (ΔE_OK × 100; under 2 is the same to the eye).
export function oklab({ r, g, b }) {
  const lin = (c) => ((c /= 255) <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  const [R, G, B] = [lin(r), lin(g), lin(b)];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** A translucent colour as it lands on a surface (the review composited over surface-panel). */
export function over(colour, ground) {
  const c = parseColour(colour);
  const g = parseColour(ground);
  return { r: c.r * c.a + g.r * (1 - c.a), g: c.g * c.a + g.g * (1 - c.a), b: c.b * c.a + g.b * (1 - c.a) };
}

export function deltaE(a, b, ground) {
  const [x, y] = [oklab(over(a, ground)), oklab(over(b, ground))];
  return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]) * 100;
}

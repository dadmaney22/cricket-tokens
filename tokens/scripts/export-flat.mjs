// Writes the design system's flat files from the DTCG source: the artifact's tokens.json, in the
// shape the Design System type reads, the tokens.css it compiles from it, and the component tier
// (component-tier.css), whose home is the head of the kit's bundle.css (see TIER_FILE below).
//
//   node scripts/export-flat.mjs [out-folder]      (default build/flat; build.mjs runs this too)
//
// These two files are what gets published to the design-system artifact and mirrored into
// docs/design/system. Until K6 the artifact's tokens.json was the source and the DTCG tiers were
// recovered from it (import-source.mjs); now it is generated, and check.mjs fails when the
// published copy and this export disagree.
//
// What the flat file needs that DTCG does not carry is kept as close to the source as it can be:
// a section's note is its group's $description, a type group's name is its subgroup's
// $description, every usage note is the token's $description. Only the file's own name and
// version and its list of themes are constants, below.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, load, resolver, isAlias } from './lib/tokens.mjs';

const NAME = 'Cricket Manager Design System';
const VERSION = 1;
// Dark is the only theme (decision 10, 2026-11-16). A colour's value is still written as
// {"dark": ...}: that is the format's per-theme shape, and it keeps the door shut on nothing.
const THEMES = [{ id: 'dark', name: 'Dark' }];

// The sections of the flat file after color and type, in the file's order. Each is one semantic
// file whose root group has the section's name.
const SECTIONS = ['spacing', 'radius', 'padding', 'margin', 'size', 'layout', 'opacity',
  'fontSize', 'lineHeight', 'fontWeight', 'letterSpacing', 'duration'];

const HEADER = '/* Total Cricket Design System — generated from tokens.json */\n\n';

const entries = (group) => Object.entries(group).filter(([k]) => !k.startsWith('$'));

// CSS writes no unit on a zero, and the flat file has always written "0".
const zero = (v) => String(v).split(' ').map((p) => (p === '0px' ? '0' : p)).join(' ');

export function buildFlat() {
  const { files, byName } = load();
  const { value, resolveValue } = resolver(byName);
  const semantic = (set) => {
    const json = files[`semantic/${set}`];
    if (!json) throw new Error(`No semantic/${set}.json`);
    return json;
  };
  const usage = (t) => (t.$description ? { usage: t.$description } : {});
  let count = 0;

  // Colour: an alias of another semantic colour stays an alias ({accent}); everything else is
  // resolved through the palette and the opacity scale.
  const colorGroup = semantic('color').color;
  const color = {
    themes: THEMES,
    tokens: entries(colorGroup).map(([name, t]) => {
      count++;
      const v = t.$value;
      if (isAlias(v) && v.startsWith('{color.')) return { name, value: `{${v.slice(7, -1)}}`, ...usage(t) };
      return { name, value: { dark: value(`color.${name}`) }, ...usage(t) };
    }),
  };

  // Type: the families, then the roles in their two groups.
  const families = Object.fromEntries(entries(semantic('font-family').fontFamily).map(([name]) => [
    name.replace(/^font-/, ''), value(`fontFamily.${name}`)]));
  const familyKey = (ref) => {
    const m = /^\{fontFamily\.font-([a-z]+)\}$/.exec(ref);
    if (!m) throw new Error(`A type role's family must be a fontFamily token: ${ref}`);
    return m[1];
  };
  const groups = entries(semantic('typography').typography).map(([, g]) => {
    const styles = entries(g).map(([name, t]) => {
      count++;
      const v = t.$value;
      const style = {
        name,
        fontSize: resolveValue(v.fontSize),
        lineHeight: String(resolveValue(v.lineHeight)),
        fontWeight: Number(resolveValue(v.fontWeight)),
      };
      if (v.letterSpacing) style.letterSpacing = resolveValue(v.letterSpacing);
      return { ...style, ...usage(t) };
    });
    const fams = [...new Set(entries(g).map(([, t]) => familyKey(t.$value.fontFamily)))];
    if (fams.length !== 1) throw new Error(`A type group must use one family: ${g.$description}`);
    return { name: g.$description, family: fams[0], styles };
  });

  const out = { name: NAME, version: VERSION, color, type: { fonts: [], families, groups } };
  for (const section of SECTIONS) {
    const file = section.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
    const group = semantic(file)[section];
    out[section] = {
      ...(group.$description ? { note: group.$description } : {}),
      tokens: entries(group).map(([name, t]) => {
        count++;
        return { name, value: zero(value(`${section}.${name}`)), ...usage(t) };
      }),
    };
  }
  return { json: out, count };
}

// The component tier as CSS: one custom property per component token, named by its path
// (--button-primary-background), each an alias of the semantic token it reads.
//
// Its home is the head of the kit's own stylesheet (docs/design/system/components/bundle.css),
// between the TIER_BEGIN and TIER_END markers, and nowhere else. tokens.json has no place for it
// (the Design System type's file lists colours, type and scales, and a non-colour family may not
// alias with var()), and tokens.css is not a file every consumer loads: the artifact's own page
// compiles its variables from tokens.json and never fetches tokens.css, and may regenerate
// tokens.css from tokens.json on a save, which would delete anything only tokens.css carried.
// Until 2026-11-23 the tier travelled in tokens.css only, and every part that reads it (Button,
// Tag, Pip, Surface, ...) drew unstyled on the artifact's page. bundle.css is loaded by every
// consumer — the artifact's page, the game, the design canvases, the render harness — so the
// stylesheet that reads the tier now carries it. The values are var() aliases, resolved at use, so
// whether bundle.css loads before or after tokens.css does not matter.
export const TIER_FILE = 'component-tier.css';
export const TIER_BEGIN = '/* BEGIN component tier: generated by tokens/scripts/export-flat.mjs. Do not edit between these markers. */';
export const TIER_END = '/* END component tier: generated by tokens/scripts/export-flat.mjs. */';

export function componentVars() {
  const { tokens } = load();
  return tokens.filter((t) => t.tier === 'component').map((t) => {
    const ref = /^\{([^{}]+)\}$/.exec(t.token.$value);
    if (!ref) throw new Error(`${t.name} must be a single reference to a semantic token: ${t.token.$value}`);
    if (!ref[1].includes('.') || ref[1].startsWith('core.')) throw new Error(`${t.name} reads {${ref[1]}}, which is not a semantic token`);
    // A semantic token's key is its CSS name, whatever section it is in.
    return { name: t.path.join('-'), value: `var(--${ref[1].split('.').at(-1)})` };
  });
}

// The component tier as its own fragment, copied byte for byte into the head of bundle.css
// between the markers (check.mjs and the web guards fail when the two disagree).
export function tierCss(components = componentVars()) {
  const lines = ['/* Generated from tokens/tokens/component/*.json by tokens/scripts/export-flat.mjs: do not edit by hand. Component tier: which role a part plays. Read by the kit\'s stylesheet, never by a page. */\n', ':root {\n'];
  for (const c of components) lines.push(`  --${c.name}: ${c.value};\n`);
  lines.push('}\n');
  return lines.join('');
}

// The block that sits at the head of bundle.css: the markers around the fragment.
export const tierBlock = (fragment = tierCss()) => `${TIER_BEGIN}\n${fragment}${TIER_END}\n`;

// What lies between the markers in a stylesheet, or null when the markers are missing.
export function tierBlockIn(css) {
  const a = css.indexOf(TIER_BEGIN), b = css.indexOf(TIER_END);
  if (a < 0 || b < a) return null;
  return css.slice(a + TIER_BEGIN.length + 1, b);
}

// tokens.css as the Design System type compiles it from tokens.json (its format.md), without the
// global type classes, which K2 retired: one block of colours, one of everything else, then the
// three font stacks. An alias becomes var(). The component tier is not here: see TIER_FILE.
export function flatCss(json) {
  const val = (v) => (typeof v === 'string' && v.startsWith('{') && v.endsWith('}') ? `var(--${v.slice(1, -1)})` : v);
  const first = json.color.themes[0].id;
  const lines = [HEADER, `:root, [data-theme="${first}"] {\n`];
  for (const t of json.color.tokens) {
    const v = typeof t.value === 'object' ? t.value[first] : t.value;
    lines.push(`  --${t.name}: ${val(v)};\n`);
  }
  lines.push('}\n');
  for (const th of json.color.themes.slice(1)) throw new Error(`Only one theme is supported, not ${th.id}`);
  lines.push('\n:root {\n');
  for (const [key, fam] of Object.entries(json)) {
    if (['name', 'version', 'color', 'type'].includes(key)) continue;
    for (const t of fam.tokens) lines.push(`  --${t.name}: ${t.value};\n`);
  }
  for (const [k, stack] of Object.entries(json.type.families)) lines.push(`  --font-${k}: ${stack};\n`);
  lines.push('}\n');
  return lines.join('');
}

export const flatJsonText = (json) => `${JSON.stringify(json, null, 2)}\n`;

// `files` are the two the artifact holds as files of its own and the mirror keeps beside it;
// `tier` is the fragment the head of bundle.css carries. All three are written to the build.
export function exportFlat(dir) {
  const { json, count } = buildFlat();
  const files = { 'tokens.json': flatJsonText(json), 'tokens.css': flatCss(json) };
  const tier = tierCss();
  if (dir) {
    mkdirSync(dir, { recursive: true });
    for (const [f, text] of Object.entries({ ...files, [TIER_FILE]: tier })) writeFileSync(join(dir, f), text);
  }
  return { files, tier, count };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const dir = process.argv[2] ?? join(ROOT, 'build', 'flat');
  const { count } = exportFlat(dir);
  console.log(`Wrote tokens.json, tokens.css (${count} tokens) and ${TIER_FILE} to ${dir}`);
}

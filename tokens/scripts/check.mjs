// Fails when the token source, the committed build and the published design system disagree,
// or when the source breaks one of its own rules.
//
//   node scripts/check.mjs            (npm run check)
//   node scripts/check.mjs --no-mirror   skip the comparison with docs/design/system
//
// 1. The build is current: building tokens/ into a scratch folder reproduces build/ byte for byte.
//    An edit to a DTCG file without `npm run build` fails here.
// 2. The published design system is this source: docs/design/system/tokens.json and tokens.css
//    (the mirror of the artifact, re-pulled after a publish) equal the export byte for byte, the
//    head of components/bundle.css carries build/flat/component-tier.css between its markers, and
//    the component tier is declared nowhere else (not in tokens.css, not lower in bundle.css).
// 3. The tiers hold: no semantic token holds a raw value (references only), no primitive is
//    unread, nothing in the semantic tier reads the component tier, and nothing reads past the
//    primitives into a component.
// 4. Equal values are decisions: within a section of the flat file, two tokens with the same value
//    (or, for two colours that are both opaque or both translucent, closer than ΔE 2 over
//    surface-panel: the review's threshold and its comparison) are either an alias, two aliases of
//    one token, or named in one another's $description (or in the description of a token either
//    is an alias of).
// 5. Tokens Studio opens it: $metadata.json lists every set, $themes.json has one theme (dark) and
//    names every set.

import { readFileSync, readdirSync, mkdtempSync, rmSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { ROOT, SOURCE, MIRROR, MODIFY, load, resolver, referencesOf, isAlias, deltaE } from './lib/tokens.mjs';
import { exportFlat, tierBlockIn, TIER_FILE } from './export-flat.mjs';

const failures = [];
const fail = (msg) => failures.push(msg);
const skipMirror = process.argv.includes('--no-mirror');

function firstDifference(a, b) {
  const la = a.split('\n'), lb = b.split('\n');
  for (let i = 0; i < Math.max(la.length, lb.length); i++) {
    if (la[i] !== lb[i]) return `line ${i + 1}:\n      expected ${JSON.stringify(la[i] ?? '(end of file)').slice(0, 200)}\n      found    ${JSON.stringify(lb[i] ?? '(end of file)').slice(0, 200)}`;
  }
  return 'they differ only in line endings';
}

const walkFiles = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  (e.isDirectory() ? walkFiles(join(dir, e.name)) : [join(dir, e.name)]));

// --- 1. The committed build is what the source builds to ---------------------------------------
const scratch = mkdtempSync(join(tmpdir(), 'cricket-tokens-'));
try {
  execFileSync(process.execPath, [join(ROOT, 'scripts', 'build.mjs'), scratch], { stdio: 'pipe' });
  const built = join(ROOT, 'build');
  for (const sub of ['css', 'js', 'flat']) {
    const fresh = walkFiles(join(scratch, sub)).map((f) => relative(scratch, f).replaceAll('\\', '/'));
    const committed = existsSync(join(built, sub)) ? walkFiles(join(built, sub)).map((f) => relative(built, f).replaceAll('\\', '/')) : [];
    for (const f of new Set([...fresh, ...committed])) {
      if (!fresh.includes(f)) { fail(`build/${f} is committed but the source no longer builds it`); continue; }
      if (!committed.includes(f)) { fail(`build/${f} is missing: run npm run build`); continue; }
      const a = readFileSync(join(scratch, f), 'utf8'), b = readFileSync(join(built, f), 'utf8');
      if (a !== b) fail(`build/${f} is not what tokens/ builds to (run npm run build), ${firstDifference(a, b)}`);
    }
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}

// --- 2. The mirror of the published artifact is this export -------------------------------------
const { files: flatFiles, tier: tierFragment, count } = exportFlat();
// The component tier has one home, the head of the kit's bundle.css (export-flat.mjs, TIER_FILE):
// no tier variable may be declared in tokens.css, where the artifact's page never looks and from
// which a regeneration out of tokens.json would drop it.
const tierNames = [...tierFragment.matchAll(/^\s*(--[a-z0-9-]+)\s*:/gm)].map((m) => m[1]);
const declares = (css, name) => new RegExp(`(^|[;{\\s])${name}\\s*:`).test(css);
for (const n of tierNames) if (declares(flatFiles['tokens.css'], n)) fail(`build/flat/tokens.css declares the component token ${n}: the tier lives only in bundle.css`);
if (!skipMirror) {
  for (const [f, text] of Object.entries(flatFiles)) {
    const mirror = readFileSync(join(MIRROR, f), 'utf8');
    if (mirror !== text) fail(`docs/design/system/${f} is not the export of tokens/ (publish build/flat/${f} to the artifact and re-pull the mirror), ${firstDifference(text, mirror)}`);
  }
  const bundle = readFileSync(join(MIRROR, 'components', 'bundle.css'), 'utf8');
  const block = tierBlockIn(bundle);
  if (block === null) fail('docs/design/system/components/bundle.css has lost its component-tier markers (export-flat.mjs TIER_BEGIN, TIER_END)');
  else if (block !== tierFragment) fail(`the component tier at the head of bundle.css is not build/flat/${TIER_FILE} (copy it between the markers, publish, re-pull), ${firstDifference(tierFragment, block)}`);
  // Every tier variable is declared once in bundle.css, inside the markers: a second declaration
  // further down would silently win over the generated one.
  if (block !== null) {
    const outside = bundle.replace(block, '');
    for (const n of tierNames) if (declares(outside, n)) fail(`bundle.css declares the component token ${n} outside the generated block`);
  }
}

// --- 3. The tiers -------------------------------------------------------------------------------
const { tokens, byName, files } = load();
const { value } = resolver(byName);
const tier = (name) => byName.get(name)?.tier;
const read = new Set();
for (const t of tokens) {
  const refs = referencesOf(t);
  refs.forEach((r) => read.add(r));
  for (const r of refs) {
    if (!byName.has(r)) fail(`${t.name} reads {${r}}, which does not exist`);
    if (t.tier === 'primitive') fail(`${t.name} is a primitive and reads {${r}}: primitives hold values`);
    if (t.tier === 'semantic' && tier(r) === 'component') fail(`${t.name} reads the component tier ({${r}})`);
  }
  if (t.tier !== 'semantic') continue;
  // References only: once every {reference} and the spaces between them are taken out, nothing
  // may remain, in the value, in each field of a composite, or in the alpha modifier.
  const parts = typeof t.token.$value === 'object' ? Object.values(t.token.$value) : [t.token.$value];
  const alpha = t.token.$extensions?.[MODIFY]?.modify?.value;
  if (alpha !== undefined) parts.push(alpha);
  for (const p of parts) {
    if (typeof p !== 'string' || p.replace(/\{[^{}]+\}/g, '').trim() !== '') fail(`${t.name} holds a raw value: ${JSON.stringify(p)}`);
  }
}
for (const t of tokens) if (t.tier === 'primitive' && !read.has(t.name)) fail(`${t.name} is a primitive nothing reads`);
// The component tier reads the semantic tier and nothing past it. A colour that is no colour (no
// fill) is the semantic color.transparent, not the primitive under it.
for (const t of tokens) {
  if (t.tier !== 'component') continue;
  for (const r of referencesOf(t)) if (tier(r) !== 'semantic') fail(`${t.name} reads {${r}}, a ${tier(r)} token: the component tier reads the semantic tier`);
}

// --- 4. Equal pairs ----------------------------------------------------------------------------
const PANEL = value('color.surface-panel');
const chain = (name) => {
  const out = [];
  for (let t = byName.get(name); t && isAlias(t.token.$value) && !t.token.$extensions?.[MODIFY];) {
    const next = t.token.$value.slice(1, -1);
    if (byName.get(next)?.tier !== 'semantic') break;
    out.push(next);
    t = byName.get(next);
  }
  return out;
};
const names = (name) => byName.get(name).token.$description ?? '';
const short = (name) => name.split('.').at(-1);
const mentions = (a, b) => new RegExp(`(^|[^a-z-])${short(b)}([^a-z-]|$)`).test(names(a));
const translucent = (v) => v.startsWith('rgba(');
let pairs = 0, aliases = 0, stated = 0;
const sections = Object.entries(files).filter(([set]) => set.startsWith('semantic/') && set !== 'semantic/typography' && set !== 'semantic/font-family');
for (const [, json] of sections) {
  const [section, group] = Object.entries(json)[0];
  const members = Object.keys(group).filter((k) => !k.startsWith('$')).map((k) => `${section}.${k}`);
  for (let i = 0; i < members.length; i++) {
    for (let j = i + 1; j < members.length; j++) {
      const [a, b] = [members[i], members[j]];
      const [va, vb] = [String(value(a)), String(value(b))];
      const equal = va === vb;
      const near = !equal && section === 'color' && translucent(va) === translucent(vb) && deltaE(va, vb, PANEL) < 2;
      if (!equal && !near) continue;
      pairs++;
      const ca = chain(a), cb = chain(b);
      if (ca.includes(b) || cb.includes(a) || ca.some((x) => cb.includes(x))) { aliases++; continue; }
      const xa = [a, ...ca], xb = [b, ...cb];
      if (xa.some((x) => xb.some((y) => mentions(x, y) || mentions(y, x)))) { stated++; continue; }
      fail(`${a} and ${b} are ${equal ? 'equal' : 'within ΔE 2'} (${va} / ${vb}) and neither an alias nor named in either's $description`);
    }
  }
}

// --- 5. Tokens Studio -------------------------------------------------------------------------
const order = JSON.parse(readFileSync(join(SOURCE, '$metadata.json'), 'utf8')).tokenSetOrder;
const themes = JSON.parse(readFileSync(join(SOURCE, '$themes.json'), 'utf8'));
if (themes.length !== 1 || themes[0].id !== 'dark') fail('$themes.json must hold one theme, dark (decision 10)');
for (const th of themes) {
  const sets = Object.keys(th.selectedTokenSets);
  for (const s of order) if (!sets.includes(s)) fail(`$themes.json (${th.id}) does not name the set ${s}`);
  for (const s of sets) if (!order.includes(s)) fail(`$themes.json (${th.id}) names ${s}, which $metadata.json does not list`);
  for (const [s, state] of Object.entries(th.selectedTokenSets)) {
    const want = s.startsWith('primitive/') ? 'source' : 'enabled';
    if (state !== want) fail(`$themes.json (${th.id}): ${s} should be "${want}", is "${state}"`);
  }
}

const perTier = Object.fromEntries(['primitive', 'semantic', 'component'].map((t) => [t, tokens.filter((x) => x.tier === t).length]));
console.log(`tokens: ${perTier.primitive} primitive, ${perTier.semantic} semantic, ${perTier.component} component; ${count} in the flat file`);
console.log(`equal or near-equal pairs within a section: ${pairs} (${aliases} aliases, ${stated} stated exceptions)`);
if (failures.length) {
  console.error(`\n${failures.length} problem${failures.length === 1 ? '' : 's'}:`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(skipMirror ? 'OK (mirror not compared)' : 'OK: the build is current and docs/design/system is its export');

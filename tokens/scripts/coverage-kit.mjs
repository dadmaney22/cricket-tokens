// Lists every CSS custom property the component kit reads, and where each one comes from now
// that the kit runs on the generated CSS instead of its own tokens.css, then checks the component
// tier against the kit: every component token is read, and no kept atom's variant rule reads a
// semantic colour directly. Writes build/kit-coverage.md; exits 1 on the component checks.
//
//   node scripts/coverage-kit.mjs [path/to/design/system/tokens.css] [--strict]
//
// The drift report checks the desktop side; this checks the web side. A variable the kit reads
// that nothing defines does not fail anywhere: the browser drops the declaration and the part
// draws in its fallback, or unstyled. Only a list like this one catches it.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const kitTokensPath = args.find((a) => !a.startsWith('--')) ?? '../docs/design/system/tokens.css';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

// The kit is read where the mirror of the design system keeps it, never copied in.
const KIT = '../docs/design/system/components';
const read = (f) => readFileSync(f, 'utf8');
const used = (text) => new Set([...text.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].map((m) => m[1]));
const defined = (text) => new Set([...text.matchAll(/(?:^|[;{\s])(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));

// What the kit reads: its stylesheet, its components (inline styles), and its preview pages.
const kitFiles = [
  `${KIT}/bundle.css`,
  ...walk(KIT).filter((f) => f.endsWith('.jsx')),
];
const reads = new Map();
for (const f of kitFiles) for (const v of used(read(f))) reads.set(v, [...(reads.get(v) ?? []), f]);

// What defines it now.
const generated = new Set(['primitives', 'tokens'].flatMap((t) => [...defined(read(`build/css/${t}.css`))]));
const kitOwn = defined(read(`${KIT}/bundle.css`));
// Variables set on an element for its children (--team-color on a header band, a bar's --pct)
// are parameters, not tokens: the kit's components set them inline, and a preview may too.
const setInline = new Set(kitFiles.filter((f) => f.endsWith('.jsx')).flatMap((f) => [
  ...defined(read(f)),
  ...[...read(f).matchAll(/["'](--[a-z0-9-]+)["']\s*:/gi)].map((m) => m[1]),
]));
const oldTokens = existsSync(kitTokensPath) ? defined(read(kitTokensPath)) : null;

// A name built at runtime ("--ball-" + n, "--team-" + code) reads as its prefix. It is covered
// when the generated files define a family under that prefix; which members the code asks for
// cannot be known without running it.
const family = (v) => v.endsWith('-') && [...generated].some((g) => g.startsWith(v));

const rows = [...reads.keys()].sort().map((v) => {
  const source = generated.has(v) || family(v) ? 'generated'
    : kitOwn.has(v) ? 'kit stylesheet'
      : setInline.has(v) ? 'parameter'
        : 'nothing';
  return { v, source, wasToken: oldTokens?.has(v) ?? null, files: reads.get(v) };
});

const by = (s) => rows.filter((r) => r.source === s);
const missing = by('nothing');
const lostFromTokens = missing.filter((r) => r.wasToken);

// ---------------------------------------------------------------------------------------------
// The kit's rules, read out of bundle.css.

function cssRules(css) {
  const rules = [];
  const body = css.replace(/\/\*[\s\S]*?\*\//g, '');
  (function walkBlock(text) {
    let i = 0;
    while (i < text.length) {
      const open = text.indexOf('{', i);
      if (open < 0) return;
      const head = text.slice(i, open).trim();
      let depth = 1;
      let j = open + 1;
      while (depth && j < text.length) { if (text[j] === '{') depth++; else if (text[j] === '}') depth--; j++; }
      const inner = text.slice(open + 1, j - 1);
      if (head.startsWith('@')) walkBlock(inner);
      else rules.push({ selectors: head.split(',').map((s) => s.trim().replace(/\s+/g, ' ')), inner });
      i = j;
    }
  })(body);
  return rules;
}

const kitRules = cssRules(read(`${KIT}/bundle.css`));

// ---------------------------------------------------------------------------------------------
// The component tier against the kit (K4 part 3, decision 12).
//
// A component token names which semantic role a part plays. It only means something if the kit's
// stylesheet reads it, so this checks both directions:
//
// 1. Every component token is read: a `var(--button-primary-background)` somewhere in bundle.css
//    or a component. A token nothing reads is a second description of the same thing, free to
//    disagree with the rule it claims to stand for, and it fails.
// 2. A kept atom's variant rules read no semantic colour directly. `.cm-btn.danger` takes its ink
//    from var(--button-danger-text), never var(--negative): the decision of which colour a
//    variant plays is the component token's, and a rule that skips it is the drift this tier
//    exists to stop. Only rules for the atom's own variants are checked, so what an organism
//    does to a button inside it (a descendant selector) stays its own business, as do the shared
//    states (.cm-st) and the atoms with one look (Checkbox, Switch, Dot), which have no tokens.
// 3. The file the kit loads defines every one: the generated fragment build/flat/component-tier.css,
//    which sits at the head of the kit's bundle.css (export-flat.mjs, TIER_FILE; check.mjs holds the
//    copy to the fragment). A token that is read but not defined is dropped by the browser. Until
//    2026-11-23 the tier lived in tokens.css, which the artifact's page never loads.
// 4. Seen as the artifact's page sees it: every variable bundle.css reads is defined by the flat
//    tokens.css (what the page compiles from tokens.json), by bundle.css itself (the tier block and
//    the kit's own declarations) or by a part that sets it inline. Nothing else is loaded there.

const ATOMS = {
  Button: ['cm-btn', ['ghost', 'quiet', 'link', 'default', 'emphasis', 'danger', 'alert', 'row', 'sm', 'lg', 'block', 'left']],
  Surface: ['cm-surface', ['card', 'panel', 'raised', 'overlay', 'outline', 'edge-negative', 'edge-warning', 'padded']],
  Tag: ['cm-tag', ['neutral', 'accent', 'positive', 'negative', 'warning', 'info', 'pill', 'action', 'k-state', 'k-reputation', 'k-fact']],
  GradeMark: ['cm-pill', ['g1', 'g2', 'g3', 'g4']],
  Pip: ['cm-pip', ['run', 'bnd', 'wkt', 'ext', 'pend', 'sm']],
  SegmentItem: ['cm-segitem', ['text', 'icon', 'tab', 'page', 'area', 'on']],
  IconButton: ['cm-iconbtn', ['sm', 'bordered']],
  Link: ['cm-link', ['default', 'on-name']],
  Divider: ['cm-divider', ['rule', 'section', 'marker']],
};

const semanticColours = new Set(Object.keys(JSON.parse(read('tokens/semantic/color.json')).color).filter((k) => !k.startsWith('$')));

// Which selectors are "the atom's own variant": one compound (no combinator), led by the atom's
// class, every other class one of its variants. Attribute and pseudo selectors do not matter.
function ownVariant(selector, [atomClass, variants]) {
  const bare = selector.replace(/:not\([^)]*\)/g, '').replace(/\[[^\]]*\]/g, '').replace(/\([^)]*\)/g, '');
  if (/[\s>+~]/.test(bare.trim())) return false;
  const classes = [...bare.matchAll(/\.([a-z0-9-]+)/g)].map((m) => m[1]);
  return classes[0] === atomClass && classes.slice(1).every((c) => variants.includes(c));
}

const problems = [];
const checkedRules = {};
for (const [atom, cfg] of Object.entries(ATOMS)) {
  checkedRules[atom] = 0;
  for (const r of kitRules) {
    if (!r.selectors.some((s) => ownVariant(s, cfg))) continue;
    checkedRules[atom]++;
    const direct = [...new Set([...r.inner.matchAll(/var\(\s*--([a-z0-9-]+)/gi)].map((m) => m[1]).filter((v) => semanticColours.has(v)))];
    for (const v of direct) problems.push(`${atom}: \`${r.selectors.join(', ')}\` reads the semantic colour --${v} directly; it should read a component token`);
  }
}

const componentTokens = [];
(function visit(node, path) {
  for (const [k, v] of Object.entries(node)) {
    if (k.startsWith('$') || !v || typeof v !== 'object') continue;
    if ('$value' in v) componentTokens.push({ name: [...path, k].join('-'), path: [...path, k].join('.'), value: v.$value });
    else visit(v, [...path, k]);
  }
})(Object.assign({}, ...readdirSync('tokens/component').map((f) => JSON.parse(read(join('tokens/component', f))))), []);

const tierDefined = defined(read('build/flat/component-tier.css'));
const unread = componentTokens.filter((t) => !reads.has(`--${t.name}`));
const undefinedForKit = componentTokens.filter((t) => !tierDefined.has(`--${t.name}`));
for (const t of unread) problems.push(`${t.path} (--${t.name}) is read by nothing in the kit: wire a rule to it or drop it`);
for (const t of undefinedForKit) problems.push(`--${t.name} is not defined in build/flat/component-tier.css, the block at the head of the kit's bundle.css`);

// 4. The artifact's page.
const flatDefined = defined(read('build/flat/tokens.css'));
const pageFamily = (v) => v.endsWith('-') && [...flatDefined].some((g) => g.startsWith(v));
const bundleReads = used(read(`${KIT}/bundle.css`));
const undefinedOnPage = [...bundleReads].filter((v) => !flatDefined.has(v) && !kitOwn.has(v) && !setInline.has(v) && !pageFamily(v)).sort();
for (const v of undefinedOnPage) problems.push(`bundle.css reads ${v}, which the artifact's page does not define (not in build/flat/tokens.css, bundle.css or a part's inline style)`);

const where = (t) => {
  const files = reads.get(`--${t.name}`) ?? [];
  const rules = kitRules.filter((r) => new RegExp(`var\\(\\s*--${t.name}[^a-z0-9-]`).test(r.inner)).map((r) => r.selectors[0]);
  return files.length ? (rules[0] ?? 'a component') + (rules.length > 1 ? ` (+${rules.length - 1})` : '') : '**nothing**';
};

const report = `# Kit coverage: what the component kit reads, and what now defines it

Generated by \`npm run coverage\`. The kit runs here on the generated CSS in place of its own
\`tokens.css\`. Every custom property it reads must therefore come from one of three places: the
generated files, the kit's own stylesheet (motion, density, colour mixes it declares itself), or a
component that sets it inline for its children.

| Source | Variables |
|---|---|
| Generated by this pipeline | ${by('generated').length} |
| Declared by the kit's own stylesheet | ${by('kit stylesheet').length} |
| Set inline by a component (a parameter, not a token) | ${by('parameter').length} |
| **Defined by nothing** | **${missing.length}** |
| Total read | ${rows.length} |

## Defined by nothing

${missing.length === 0 ? '_None. Every variable the kit reads is defined._' : `Each of these is read somewhere in the kit and declared nowhere, so the browser drops the
declaration that uses it. "In tokens.css" says whether the kit's hand-written file defined it, which
separates a gap this pipeline opened from one the kit already had.

| Variable | In tokens.css | Read in |
|---|---|---|
${missing.map((r) => `| \`${r.v}\` | ${r.wasToken === null ? '?' : r.wasToken ? 'yes' : 'no'} | ${[...new Set(r.files.map((f) => f.replace(/\\/g, '/').split('/').pop()))].slice(0, 4).join(', ')} |`).join('\n')}`}

## Declared by the kit's own stylesheet

${by('kit stylesheet').map((r) => `\`${r.v}\``).join(' ')}

These are the kit's own: the transition built from the duration tokens, colour mixes and density
scopes. They work, but they sit outside the token source.

## The component tier against the kit

${componentTokens.length} component tokens; **${componentTokens.length - unread.length} are read** by the kit's stylesheet or a component${unread.length ? `, ${unread.length} are not` : ''}.
Variant rules checked for a direct read of a semantic colour: ${Object.entries(checkedRules).map(([a, n]) => `${a} ${n}`).join(', ')}${problems.length ? '' : ' (none reads one)'}.

${problems.length ? `### Problems\n\n${problems.map((p) => `- ${p}`).join('\n')}\n\n` : ''}| Component token | Reads | First read in |
|---|---|---|
${componentTokens.map((t) => `| \`${t.path}\` | \`${t.value}\` | ${where(t).replace(/\|/g, '\\|')} |`).join('\n')}
`;

writeFileSync('build/kit-coverage.md', report);
console.log(`component tier: ${componentTokens.length} tokens, ${componentTokens.length - unread.length} read by the kit; variant rules checked: ${Object.entries(checkedRules).map(([a, n]) => `${a} ${n}`).join(', ')}`);
for (const p of problems) console.log(`  PROBLEM: ${p}`);
console.log(`kit reads ${rows.length} variables: ${by('generated').length} generated, ${by('kit stylesheet').length} kit's own, ${by('parameter').length} parameters, ${missing.length} defined by nothing (${lostFromTokens.length} of them were in tokens.css)`);
if (missing.length) console.log('  ' + missing.map((r) => r.v).join(' '));
console.log('written build/kit-coverage.md');
// A component token nothing reads, or a variant rule that skips its token, always fails: that is
// the check. The older "defined by nothing" report only fails under --strict.
if (problems.length) process.exit(1);
if (strict && missing.length) process.exit(1);

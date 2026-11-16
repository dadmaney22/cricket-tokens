// Lists every CSS custom property the component kit reads, and where each one comes from now
// that the kit runs on the generated CSS instead of its own tokens.css. Writes
// build/kit-coverage.md.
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
const kitTokensPath = args.find((a) => !a.startsWith('--')) ?? '../cricket game/docs/design/system/tokens.css';

const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
  e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);

const read = (f) => readFileSync(f, 'utf8');
const used = (text) => new Set([...text.matchAll(/var\(\s*(--[a-z0-9-]+)/gi)].map((m) => m[1]));
const defined = (text) => new Set([...text.matchAll(/(?:^|[;{\s])(--[a-z0-9-]+)\s*:/gi)].map((m) => m[1]));

// What the kit reads: its stylesheet, its components (inline styles), and its preview pages.
const kitFiles = [
  'kit/bundle.css',
  ...walk('kit/components').filter((f) => f.endsWith('.jsx')),
  ...walk('src/kit').filter((f) => f.endsWith('.jsx')),
];
const reads = new Map();
for (const f of kitFiles) for (const v of used(read(f))) reads.set(v, [...(reads.get(v) ?? []), f]);

// What defines it now.
const generated = new Set(['primitives', 'dark', 'light'].flatMap((t) => [...defined(read(`build/css/${t}.css`))]));
const kitOwn = defined(read('kit/bundle.css'));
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
// Component tokens against the kit's CSS.
//
// A component token written for a kit atom records the rule it stands for ($extensions
// "cricket.tokens".kit: a selector and a property). This reads that rule out of bundle.css and
// checks it uses the variable the token points at. Without the check, a component tier written
// beside an existing stylesheet is a second description of the same thing, free to disagree.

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

const kitRules = cssRules(read('kit/bundle.css'));
const declared = (selector, property) => kitRules
  .filter((r) => r.selectors.includes(selector))
  .flatMap((r) => [...r.inner.matchAll(new RegExp(`(?:^|;|\\s)${property}\\s*:\\s*([^;]+)`, 'g'))].map((m) => m[1].trim()));

const cssNameOf = (path) => {
  let p = path.split('.');
  if (p[0] === 'color') p = p.slice(1);
  if (p.length > 1 && p.at(-1) === 'default') p = p.slice(0, -1);
  return `--${p.join('-')}`;
};

const checks = [];
for (const file of readdirSync('tokens/component')) {
  (function visit(node, path) {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') || !v || typeof v !== 'object') continue;
      if ('$value' in v) {
        const kit = v.$extensions?.['cricket.tokens']?.kit;
        if (!kit) continue;
        const expected = cssNameOf(v.$value.slice(1, -1));
        const values = declared(kit.selector, kit.property);
        const vars = values.map((x) => /var\(\s*(--[a-z0-9-]+)/.exec(x)?.[1] ?? x);
        checks.push({ token: [...path, k].join('.'), expected, kit, found: vars, ok: vars.includes(expected) });
      } else visit(v, [...path, k]);
    }
  })(JSON.parse(read(join('tokens/component', file))), []);
}
const failed = checks.filter((c) => !c.ok);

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

These are the kit's own: motion (\`--duration-*\`, \`--transition-control\`), the type scale's
line heights and weights under their earlier names, and density scopes. They work, but they sit
outside the token source, so nothing outside the web kit can read them. Moving them into
\`tokens/\` is the next step for the desktop app to share its motion and weights.

## Component tokens against the kit's CSS

Each component token written for a kit atom names the rule it stands for. ${checks.length} are
checked; **${checks.length - failed.length} agree** with the kit's stylesheet${failed.length ? `, ${failed.length} do not` : ''}.

| Token | Points at | Kit rule | Kit uses |
|---|---|---|---|
${checks.map((c) => `| \`${c.token}\` | \`${c.expected}\` | \`${c.kit.selector} { ${c.kit.property} }\` | ${c.ok ? 'same' : `**${c.found.join(', ') || 'no such rule'}**`} |`).join('\n')}
`;

writeFileSync('build/kit-coverage.md', report);
console.log(`component tokens checked against kit CSS: ${checks.length - failed.length}/${checks.length} agree`);
for (const f of failed) console.log(`  ${f.token}: expected ${f.expected} in ${f.kit.selector} { ${f.kit.property} }, found ${f.found.join(', ') || 'nothing'}`);
if (strict && failed.length) process.exit(1);
console.log(`kit reads ${rows.length} variables: ${by('generated').length} generated, ${by('kit stylesheet').length} kit's own, ${by('parameter').length} parameters, ${missing.length} defined by nothing (${lostFromTokens.length} of them were in tokens.css)`);
if (missing.length) console.log('  ' + missing.map((r) => r.v).join(' '));
console.log('written build/kit-coverage.md');
if (strict && missing.length) process.exit(1);

// Compares the XAML the pipeline generates with the app's hand-maintained Tokens.axaml, and
// writes what differs to build/avalonia/drift-report.md.
//
//   node scripts/compare-avalonia.mjs [path/to/Tokens.axaml] [--strict]
//
// The app's file predates this pipeline and was kept in step with the design system by hand. This
// is the evidence for replacing it: every token where the two agree is one the pipeline can take
// over safely, and every one where they disagree is drift that a hand-copied file let in. A
// difference is a finding, not a failure; --strict makes it one, for CI once the app adopts the
// generated file.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const appPath = args.find((a) => !a.startsWith('--')) ?? '../cricket game/src/Cricket.App/Theme/Tokens.axaml';
if (!existsSync(appPath)) {
  // Without the game's repository beside this one there is nothing to compare against. The last
  // report is committed, so the docs still show it; only --strict treats this as a failure.
  console.warn(`No Tokens.axaml at ${appPath}; keeping the last drift report. Pass its path as the first argument.`);
  process.exit(strict ? 2 : 0);
}

// ---------------------------------------------------------------------------------------------
// A deliberately small XAML reader: the resource elements this design system uses, and nothing
// else. Comments go first, because the app's file documents its own tokens with examples in them.

const ELEMENT = /<(SolidColorBrush|Color|x:Double|Thickness|CornerRadius|FontWeight)\s+x:Key="([^"]+)"([^>]*?)(?:\/>|>([^<]*)<\/\1>)/g;
const attr = (text, name) => new RegExp(`\\b${name}="([^"]*)"`).exec(text)?.[1];

function readResources(xaml) {
  const out = new Map();
  for (const [, kind, key, attrs, inner] of xaml.replace(/<!--[\s\S]*?-->/g, '').matchAll(ELEMENT)) {
    out.set(key, { kind, raw: kind === 'SolidColorBrush' ? { color: attr(attrs, 'Color'), opacity: attr(attrs, 'Opacity') } : inner.trim() });
  }
  return out;
}

// Splits Tokens.axaml into what applies everywhere and what each theme dictionary overrides.
function readApp(xaml) {
  const themes = {};
  const shared = xaml.replace(/<ResourceDictionary x:Key="(\w+)">([\s\S]*?)<\/ResourceDictionary>/g, (_, theme, body) => {
    themes[theme.toLowerCase()] = readResources(body);
    return '';
  });
  return { shared: readResources(shared), themes };
}

// ---------------------------------------------------------------------------------------------
// Normalising, so two spellings of one value compare equal: #3ddc97 at Opacity 0.13 is #213DDC97,
// "12,6" is "12,6,12,6", and a colour named by another resource is that resource's colour.

function colour(raw, lookup) {
  let { color, opacity } = typeof raw === 'string' ? { color: raw } : raw;
  const ref = /^\{(?:Static|Dynamic)Resource (\w+)\}$/.exec(color ?? '');
  if (ref) color = lookup(ref[1]);
  if (!color) return null;
  let m = /^#([0-9a-f]{2})?([0-9a-f]{6})$/i.exec(color);
  if (!m) return color;
  let a = m[1] ? parseInt(m[1], 16) / 255 : 1;
  if (opacity) a *= +opacity;
  return a >= 0.999 ? `#${m[2].toUpperCase()}` : `#${Math.round(a * 255).toString(16).padStart(2, '0').toUpperCase()}${m[2].toUpperCase()}`;
}

function sides(raw) {
  const p = raw.split(/[,\s]+/).filter(Boolean).map(Number);
  if (p.length === 1) return [p[0], p[0], p[0], p[0]].join(',');
  if (p.length === 2) return [p[0], p[1], p[0], p[1]].join(',');
  return p.join(',');
}

function normalise(entry, lookup) {
  if (!entry) return null;
  switch (entry.kind) {
    case 'SolidColorBrush': case 'Color': return colour(entry.raw, lookup);
    case 'Thickness': case 'CornerRadius': return sides(entry.raw);
    case 'x:Double': return String(Number(entry.raw));
    default: return entry.raw;
  }
}

// ---------------------------------------------------------------------------------------------

const app = readApp(readFileSync(appPath, 'utf8'));
const generated = {
  shared: readResources(readFileSync('build/avalonia/Resources.axaml', 'utf8')),
  themes: Object.fromEntries(['dark', 'light'].map((t) => [t, readResources(readFileSync(`build/avalonia/Theme.${t}.axaml`, 'utf8'))])),
};

const appLookup = (theme) => (key) => {
  const e = app.themes[theme]?.get(key) ?? app.shared.get(key);
  return e ? colour(e.raw, appLookup(theme)) : null;
};

// The component tier is new: the app draws its components in styles, not from per-component
// tokens, so those keys cannot be expected in Tokens.axaml and are counted apart.
// The exact keys the component files generate, by the build's own naming rule. A prefix match
// would be wrong: ChipMark and PipRun are semantic tokens that merely start like a component.
const pascal = (path) => {
  const p = path.at(-1) === 'default' ? path.slice(0, -1) : path;
  return p.flatMap((s) => s.split('-')).map((w) => w[0].toUpperCase() + w.slice(1)).join('');
};
const componentKeys = new Set();
for (const f of readdirSync('tokens/component').filter((x) => x.endsWith('.json'))) {
  (function visit(node, path) {
    for (const [k, v] of Object.entries(node)) {
      if (k.startsWith('$') || !v || typeof v !== 'object') continue;
      if ('$value' in v) componentKeys.add(pascal([...path, k]));
      else visit(v, [...path, k]);
    }
  })(JSON.parse(readFileSync(`tokens/component/${f}`, 'utf8')), []);
}
const COMPONENT = { test: (key) => componentKeys.has(key) };

// Naming drift. The app renamed some tokens as it grew (a team's colour is TeamColorPAK there,
// team-pak in the source). Each rule is one pattern seen across a whole family, never a one-off
// guess, and a token found only under its app name is reported as renamed, so the drift in naming
// is visible as well as the drift in value.
const TEAM_CODE = { Sa: 'RSA', Nz: 'NZL', Sl: 'SRI', Wi: 'WIN' };
const RENAMES = [
  [/^Team(Afg|Aus|Ban|Eng|Ind|Ire|Nz|Pak|Sa|Sl|Wi|Zim)$/, (_, c) => `TeamColor${TEAM_CODE[c] ?? c.toUpperCase()}`],
  [/^Grade(High|Mid|Low|Poor)$/, (_, g) => `Grade${g}Fill`],
  [/^LineHeight(\w+)$/, (_, s) => `Line${s}`],
  [/^Glyph(Profile|Row|Shot)$/, (_, s) => `GlyphSize${s}`],
  [/^ChipMark$/, () => 'GlyphSizeChipMark'],
  [/^ScrollbarThickness$/, () => 'ScrollBarThickness'],
  [/^FieldingCircle$/, () => 'FieldingCircleLine'],
  [/^AvatarProfile$/, () => 'AvatarSizeProfile'],
];
function appNameFor(key) {
  const rule = RENAMES.find(([re]) => re.test(key));
  return rule ? key.replace(rule[0], rule[1]) : null;
}

// A margin is one number in the source ("16px under a screen's heading block") and a Thickness in
// the app, which has to say which side. Same value, different shape: worth knowing, not drift.
const sameShape = (gv, av, g, a) => g.kind === 'x:Double' && a.kind === 'Thickness'
  && av.split(',').filter((n) => n !== '0').every((n) => n === gv);

const rows = [];
function compare(scope, genMap, appFind, lookup) {
  for (const [key, g] of genMap) {
    let appKey = key;
    let a = appFind(key);
    if (!a && appNameFor(key)) { appKey = appNameFor(key); a = appFind(appKey); }
    const gv = normalise(g, () => null);
    const av = normalise(a, lookup);
    const status = COMPONENT.test(key) ? 'component'
      : !a ? 'missing'
        : gv === av ? (appKey === key ? 'match' : 'renamed')
          : sameShape(gv, av, g, a) ? 'shape'
            : 'differs';
    rows.push({ scope, key, appKey, status, generated: gv, app: av });
  }
}

compare('shared', generated.shared, (k) => app.shared.get(k), () => null);
for (const theme of ['dark', 'light']) {
  compare(theme, generated.themes[theme], (k) => app.themes[theme]?.get(k) ?? app.shared.get(k), appLookup(theme));
}

const count = (s) => rows.filter((r) => r.status === s).length;
const tokenRows = rows.filter((r) => r.status !== 'component');
const appKeys = new Set([...app.shared.keys(), ...Object.values(app.themes).flatMap((m) => [...m.keys()])]);
const generatedKeys = new Set(rows.flatMap((r) => [r.key, r.appKey]));
const appOnly = [...appKeys].filter((k) => !generatedKeys.has(k));

const table = (list) => list.length === 0 ? '_None._' : ['| Scope | Token | App key | Generated | App |', '|---|---|---|---|---|',
  ...list.map((r) => `| ${r.scope} | \`${r.key}\` | ${r.appKey === r.key ? 'same' : `\`${r.appKey}\``} | \`${r.generated}\` | ${r.app === null ? '—' : `\`${r.app}\``} |`)].join('\n');
const of = (status) => rows.filter((r) => r.status === status);

const report = `# Drift report: generated XAML against the app's Tokens.axaml

Generated by \`npm run check\`. Compares every key this pipeline generates with the same key in the
hand-maintained \`Tokens.axaml\`, after normalising notation: an \`Opacity\` attribute folded into the
colour's alpha, \`12,6\` read as \`12,6,12,6\`, a colour that names another resource resolved.

| Outcome | Count |
|---|---|
| Tokens compared (semantic tier; colours once per theme) | ${tokenRows.length} |
| **Match** | **${count('match')}** |
| Match under a different name | ${count('renamed')} |
| Same value, different shape | ${count('shape')} |
| **Differ** | **${count('differs')}** |
| Generated, not in the app | ${count('missing')} |
| Component tier (new, not expected in the app) | ${count('component')} |
| In the app, not generated | ${appOnly.length} |

## Differ

The source and the app disagree. The design system is the source of truth, so each of these is
either a value the app has drifted from, or a deliberate change in the app that was never written
back to the source. Either way, someone has to decide which one is right.

${table(of('differs'))}

## Match under a different name

The value agrees; the name does not. Adopting the generated file means renaming these in the app's
views, or adding the app's names to the source.

${table(of('renamed'))}

## Same value, different shape

A margin is one number in the source and a \`Thickness\` in the app, which has to say which side
it applies to. The design system has no way to say "16px, below", so the app does.

${table(of('shape'))}

## Generated, not in the app

${table(of('missing'))}

## In the app, not generated

Keys the app defines that the design system does not export. Most are app-only plumbing (control
template overrides, Avalonia's own resource names); some are design decisions that live only in
XAML and would need adding to the source before the generated file could replace this one.

${appOnly.sort().map((k) => `\`${k}\``).join(' ')}
`;

writeFileSync('build/avalonia/drift-report.md', report);
console.log(`compared ${tokenRows.length}: ${count('match')} match, ${count('renamed')} renamed, ${count('shape')} shape, ${count('differs')} differ, ${count('missing')} not in the app`);
console.log(`${count('component')} component tokens (new), ${appOnly.length} app keys not generated`);
console.log('written build/avalonia/drift-report.md');
if (strict && (count('differs') || count('missing'))) process.exit(1);

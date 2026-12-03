// Copies the game's design-token pipeline, its component kit and its Storybook into this
// repository, so the public pipeline is the one the game ships with rather than a fork of it.
//
//   node scripts/sync-from-game.mjs [path to the game's repository]   (default: ../cricket game)
//
// The layout here repeats the game's at the same depths, so every script and story runs with its
// relative paths unchanged:
//
//   tokens/                   <- tokens/                   (DTCG source, Style Dictionary build, checks)
//   docs/design/system/       <- docs/design/system/       (the published kit: components, bundle.css, tokens)
//   apps/storybook/           <- src/Cricket.Web, in part  (Storybook, its generators, the fonts)
//
// Of the game's web project only the Storybook comes across: its screens, presenters, bridge and
// fixtures are the game, not the design system, and stay in the game's repository.
//
// Nothing copied is edited, with one exception: the Storybook's docs pages say "from src/Cricket.Web",
// the folder they sit in there; that one path is rewritten to apps/storybook so the instructions run
// here. Copies are refused when the game's working tree has uncommitted changes under a copied path,
// so what lands here is always a commit of the game, and SOURCE.md names it.

import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const game = resolve(process.argv[2] ?? join(here, '..', 'cricket game'));
if (!existsSync(join(game, 'tokens', 'tokens')) || !existsSync(join(game, 'docs', 'design', 'system', 'components'))) {
  console.error(`No game repository at ${game} (expected tokens/tokens and docs/design/system/components).`);
  process.exit(2);
}

const WEB = 'src/Cricket.Web';
// The game's web project, file by file or folder by folder: only what the Storybook needs to run.
const STORYBOOK = [
  '.storybook',
  'scripts/gen-kit.mjs', 'scripts/gen-stories.mjs', 'scripts/kit-props.mjs', 'scripts/kit-examples.mjs', 'scripts/test-stories.mjs',
  'src/kit.gen.ts', 'src/styles.css', 'src/fonts.css', 'src/fonts',
  'stories/Introduction.mdx', 'stories/docs', 'stories/tokens', 'stories/pipeline', 'stories/interactions',
  'vite.config.ts',
];
// Copied whole, less what each package installs or generates outside its committed build.
const SKIP = new Set(['node_modules', 'storybook-static', 'kit']);

const git = (...args) => execFileSync('git', ['-C', game, ...args], { encoding: 'utf8' }).trim();
const copiedPaths = ['tokens', 'docs/design/system', ...STORYBOOK.map((p) => `${WEB}/${p}`)];
const dirty = git('status', '--porcelain', '--', ...copiedPaths);
if (dirty) {
  console.error(`The game has uncommitted changes under a copied path; commit or stash them first:\n${dirty}`);
  process.exit(1);
}
const commit = git('rev-parse', '--short=8', 'HEAD');
const date = git('log', '-1', '--format=%cs');

function copy(from, to) {
  // Clear the old copy, but keep what this side installed or built (node_modules above all), so a
  // sync does not need a fresh `npm run setup` after it.
  if (existsSync(to) && statSync(to).isDirectory()) {
    for (const e of readdirSync(to)) if (!SKIP.has(e)) rmSync(join(to, e), { recursive: true, force: true });
  } else rmSync(to, { recursive: true, force: true });
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true, filter: (src) => !SKIP.has(src.split(/[\\/]/).pop()) || statSync(src).isFile() });
}

copy(join(game, 'tokens'), join(here, 'tokens'));
copy(join(game, 'docs', 'design', 'system'), join(here, 'docs', 'design', 'system'));
for (const p of STORYBOOK) copy(join(game, WEB, p), join(here, 'apps', 'storybook', p));

// The one rewrite: where the docs pages say to run their commands.
const walk = (dir) => readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]));
let rewritten = 0;
for (const file of walk(join(here, 'apps', 'storybook', 'stories')).filter((f) => f.endsWith('.mdx'))) {
  const text = readFileSync(file, 'utf8');
  if (text.includes(WEB)) {
    writeFileSync(file, text.replaceAll(WEB, 'apps/storybook'));
    rewritten++;
  }
}

writeFileSync(join(here, 'SOURCE.md'), `# Source

Synced from the game's repository at commit \`${commit}\` (${date}) by \`npm run sync\`.

| Here | In the game |
|---|---|
| \`tokens/\` | \`tokens/\` |
| \`docs/design/system/\` | \`docs/design/system/\` |
| \`apps/storybook/\` | \`${WEB}/\`: ${STORYBOOK.map((p) => `\`${p}\``).join(', ')} |

Copied unedited, except that \`${WEB}\` reads \`apps/storybook\` in the Storybook's docs pages.
Files in \`apps/storybook\` not listed above (\`package.json\`, \`stories/portfolio/\`) belong to this
repository.
`);

console.log(`Synced from ${commit} (${date}): tokens, docs/design/system, and ${STORYBOOK.length} Storybook paths; ${rewritten} docs page(s) rewritten.`);
console.log(`Files: ${walk(join(here, 'tokens')).filter((f) => !f.includes('node_modules')).length} in tokens/, ${walk(join(here, 'docs')).length} in docs/, ${walk(join(here, 'apps', 'storybook')).filter((f) => !f.includes('node_modules')).length} in apps/storybook/ (${relative(here, game) || game}).`);

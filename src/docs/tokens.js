// Reads the token source itself (not the build output) so the docs can show what the build
// throws away: which token a value came from, and the chain of references in between.

const files = import.meta.glob('../../tokens/**/*.json', { eager: true, import: 'default' });

export const THEMES = ['dark', 'light'];

// A token's tier is the folder its file sits in, never a guess from its name: tag.dot is a
// semantic token even though the Tag component's tokens also start with "tag".
function flatten(node, tier, path = [], out = new Map()) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    const here = [...path, key];
    if (value && typeof value === 'object' && '$value' in value) out.set(here.join('.'), { ...value, path: here, tier });
    else if (value && typeof value === 'object') flatten(value, tier, here, out);
  }
  return out;
}

const setFor = (theme) => Object.entries(files)
  .filter(([file]) => !file.includes('$') && (!file.includes('/semantic/color.') || file.endsWith(`color.${theme}.json`)))
  .reduce((all, [file, json]) => new Map([...all, ...flatten(json, /\/tokens\/(\w+)\//.exec(file)[1])]), new Map());

export const tokens = Object.fromEntries(THEMES.map((t) => [t, setFor(t)]));

export const tierOf = (path) => tokens.dark.get(path)?.tier;

/** The CSS custom property a token becomes: the same rule as the build's name transform. */
export function cssName(path) {
  let p = path.split('.');
  if (p[0] === 'color') p = p.slice(1);
  if (p.length > 1 && p.at(-1) === 'default') p = p.slice(0, -1);
  return `--${p.join('-')}`;
}

const REF = /^\{([^}]+)\}$/;
const alphaOf = (token) => token.$extensions?.['studio.tokens']?.modify?.value;

/**
 * Follows a token's references to the value at the bottom.
 * Returns the paths visited (the token first), the raw value, and any alpha applied on the way.
 */
export function resolve(path, theme = 'dark') {
  const set = tokens[theme];
  const steps = [];
  let alpha;
  let token = set.get(path);
  while (token) {
    steps.push(token.path.join('.'));
    alpha ??= alphaOf(token);
    const ref = typeof token.$value === 'string' && REF.exec(token.$value);
    if (!ref) break;
    token = set.get(ref[1]);
  }
  // A multi-value token ("{dimension.6} {dimension.12}") holds several references in one string;
  // each is resolved in place, since there is no single chain to follow.
  let value = token?.$value;
  if (typeof value === 'string' && value.includes('{')) {
    value = value.replace(/\{([^}]+)\}/g, (_, p) => resolve(p, theme).value);
  }
  return { steps, value, alpha };
}

/** Every token whose path starts with the prefix, in source order. */
export const under = (prefix, theme = 'dark') => [...tokens[theme].values()].filter((t) => {
  const p = t.path.join('.');
  return p === prefix || p.startsWith(`${prefix}.`);
});

/** Which tokens refer directly to this one: how a primitive is actually used. */
export function referrers(path, theme = 'dark') {
  const needle = `{${path}}`;
  return [...tokens[theme].values()].filter((t) => typeof t.$value === 'string' && t.$value.includes(needle));
}

export const firstSentence = (text = '') => text.split(/(?<=\.)\s/)[0];

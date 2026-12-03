// Reads the built stylesheets as text, so the catalogue shows exactly what the game loads.
// Each declaration is `--name: value; /** description */`, one per line: the form the build writes.

import primitivesCss from '../../../../tokens/build/css/primitives.css?raw';
import tokensCss from '../../../../tokens/build/css/tokens.css?raw';

const DECLARATION = /^\s*--([\w-]+):\s*(.+?);(?:\s*\/\*\*\s*(.*?)\s*\*\/)?\s*$/;

function parse(css, tier) {
  return css.split('\n').flatMap((line) => {
    const m = DECLARATION.exec(line);
    return m ? [{ name: m[1], value: m[2], description: m[3] ?? '', tier }] : [];
  });
}

/** Primitive tier: what values exist. */
export const primitives = parse(primitivesCss, 'primitive');

// Which tokens are the component tier comes from the source, not from a guess at their names:
// the build names a component token by its path (button.padding.regular -> --button-padding-regular),
// and the files under tokens/tokens/component are the only place that tier is written.
const componentFiles = import.meta.glob('../../../../tokens/tokens/component/*.json', { eager: true, import: 'default' });

function pathsOf(node, path = [], out = []) {
  for (const [key, value] of Object.entries(node)) {
    if (key.startsWith('$')) continue;
    if (value && typeof value === 'object' && '$value' in value) out.push([...path, key].join('-'));
    else if (value && typeof value === 'object') pathsOf(value, [...path, key], out);
  }
  return out;
}

const componentNames = new Set(Object.values(componentFiles).flatMap((json) => pathsOf(json)));
const all = parse(tokensCss, 'semantic');

export const semantic = all.filter((t) => !componentNames.has(t.name));
export const components = all.filter((t) => componentNames.has(t.name)).map((t) => ({ ...t, tier: 'component' }));

export const startsWith = (list, prefix) => list.filter((t) => t.name.startsWith(prefix));

// Finds what a kit part looks like when the kit's own designers drew it: runs the part's preview
// page script against a recording stand-in for the kit and React, and keeps the props each part was
// given. Running it (rather than reading the source) means a prop computed from state or a helper,
// `value: a[0]`, is seen as the value it had, not as an expression.
//
// Nothing is rendered: every kit part is a recorder, user components in the preview are called once
// to see what they draw, and hooks answer with their initial values.

import vm from 'node:vm';

const EL = Symbol('element');
const PART = Symbol('part');
const FRAGMENT = Object.assign(function Fragment() {}, { fragment: true });

const isEl = (v) => v !== null && typeof v === 'object' && v[EL] === true;

function makeKit() {
  const parts = new Map();
  const kit = new Proxy({}, {
    get(_, name) {
      if (typeof name !== 'string') return undefined;
      if (!parts.has(name)) parts.set(name, Object.assign(function () { return null; }, { [PART]: name, names: [] }));
      return parts.get(name);
    },
  });
  return kit;
}

function makeReact() {
  return {
    Fragment: FRAGMENT,
    createElement(type, props, ...children) {
      return { [EL]: true, t: type, p: props ?? {}, c: children };
    },
    useState: (init) => [typeof init === 'function' ? init() : init, () => {}],
    useReducer: (_r, init) => [init, () => {}],
    useRef: (init) => ({ current: init ?? null }),
    useMemo: (fn) => fn(),
    useCallback: (fn) => fn,
    useEffect() {},
    useLayoutEffect() {},
    useContext: () => undefined,
    useId: () => 'id',
    createContext: (d) => ({ Provider: FRAGMENT, _d: d }),
    memo: (c) => c,
    forwardRef: (c) => c,
  };
}

/** Every call of a kit part, in the order the preview drew them: { name, props, children }. */
function walkAll(roots) {
  const calls = [];
  let budget = 400;
  const seen = new Set();
  function walk(node, depth) {
    if (budget-- <= 0 || depth > 30 || node == null) return;
    if (Array.isArray(node)) { node.forEach((n) => walk(n, depth + 1)); return; }
    if (!isEl(node)) return;
    const { t, p, c } = node;
    if (typeof t === 'function' && t[PART]) {
      calls.push({ name: t[PART], props: p, children: c });
      for (const v of Object.values(p)) if (typeof v !== 'function') walk(v, depth + 1);
      c.forEach((n) => walk(n, depth + 1));
    } else if (typeof t === 'function' && !t.fragment) {
      if (seen.has(t) && depth > 6) return;
      seen.add(t);
      try { walk(t({ ...p, children: c.length <= 1 ? c[0] : c }), depth + 1); } catch { /* a demo that needs the DOM: skip it */ }
    } else {
      for (const v of Object.values(p)) if (typeof v !== 'function' && v !== null && typeof v === 'object') walk(v, depth + 1);
      c.forEach((n) => walk(n, depth + 1));
    }
  }
  roots.forEach((r) => walk(r, 0));
  return calls;
}

/** Runs each <script> of a preview page; returns the kit calls it made. Throws nothing. */
export function captureCalls(html) {
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const calls = [];
  for (const code of scripts) {
    const roots = [];
    const React = makeReact();
    const sandbox = {
      React,
      ReactDOM: { createRoot: () => ({ render: (el) => roots.push(el) }) },
      document: { getElementById: () => ({}), querySelector: () => ({}), createElement: () => ({ style: {} }), body: {} },
      console: { log() {}, warn() {}, error() {} },
      setTimeout: () => 0, setInterval: () => 0, clearTimeout() {}, clearInterval() {},
      requestAnimationFrame: () => 0, cancelAnimationFrame() {},
      matchMedia: () => ({ matches: false, addEventListener() {} }),
    };
    sandbox.window = sandbox;
    sandbox.CricketManagerDesignSystem_9ca33b = makeKit();
    try {
      vm.runInContext(code, vm.createContext(sandbox), { timeout: 1000 });
    } catch { /* keep whatever was rendered before it threw */ }
    calls.push(...walkAll(roots));
  }
  return calls;
}

// ---- turning a recorded call into things a story can hold ------------------------------------

/** True when the value is plain data: JSON would carry it whole. */
export function isData(v) {
  if (v === null || ['string', 'number', 'boolean'].includes(typeof v)) return true;
  if (typeof v === 'undefined' || typeof v === 'function' || typeof v === 'symbol') return false;
  if (isEl(v)) return false;
  if (Array.isArray(v)) return v.every(isData);
  return Object.values(v).every(isData);
}

/** JavaScript source for a value that is not plain data: elements become h(C.Part, …) calls. */
export function toSrc(v) {
  if (v === undefined) return 'undefined';
  if (v === null || typeof v === 'string' || typeof v === 'boolean') return JSON.stringify(v);
  if (typeof v === 'number') return Number.isFinite(v) ? String(v) : 'undefined';
  if (typeof v === 'function') return v[PART] ? `C.${v[PART]}` : '() => {}';
  if (Array.isArray(v)) return `[${v.map(toSrc).join(', ')}]`;
  if (isEl(v)) return elementSrc(v);
  return `{ ${Object.entries(v).map(([k, x]) => `${JSON.stringify(k)}: ${toSrc(x)}`).join(', ')} }`;
}

function elementSrc({ t, p, c }) {
  if (typeof t === 'function' && !t[PART] && !t.fragment) {
    try { return toSrc(t({ ...p, children: c.length <= 1 ? c[0] : c })); } catch { return 'null'; }
  }
  const type = typeof t === 'string' ? JSON.stringify(t) : t.fragment ? 'React.Fragment' : `C.${t[PART]}`;
  const props = Object.keys(p).length ? toSrc(p) : 'null';
  return `h(${type}, ${props}${c.map((x) => `, ${toSrc(x)}`).join('')})`;
}

/**
 * The best example of `name` in a preview: the call that sets the most props (the fullest drawing
 * of the part). Returns { args, fixed, children, callbacks } or null when the preview never draws it.
 *   args       plain data, one entry per prop: the Playground's starting values
 *   fixed      source text for props that are elements or hold them (an icon): composed, not controlled
 *   children   a string (a text control) or an array of source text (fixed composition)
 *   callbacks  names of the function props the example passed
 */
export function bestExample(calls, name) {
  const mine = calls.filter((c) => c.name === name);
  if (!mine.length) return null;
  const score = (c) => Object.keys(c.props).filter((k) => c.props[k] !== undefined).length;
  const best = mine.reduce((a, b) => (score(b) > score(a) ? b : a));
  const args = {};
  const fixed = {};
  const callbacks = [];
  for (const [k, v] of Object.entries(best.props)) {
    if (v === undefined || k === 'key') continue;
    if (typeof v === 'function') callbacks.push(k);
    else if (isData(v)) args[k] = JSON.parse(JSON.stringify(v));
    else fixed[k] = toSrc(v);
  }
  let children;
  const kids = best.children.flat(Infinity).filter((x) => x != null && x !== false);
  if (kids.length === 1 && typeof kids[0] === 'string') children = kids[0];
  else if (kids.length) children = kids.map(toSrc);
  return { args, fixed, children, callbacks };
}

import { THEMES, cssName, firstSentence, referrers, resolve, tierOf, tokens, under } from './tokens.js';
import './blocks.css';

const Tier = ({ path }) => {
  const tier = tierOf(path);
  return <span className={`tk-tier tk-tier--${tier}`}>{tier}</span>;
};

const describeValue = ({ value, alpha }) =>
  alpha === undefined ? String(value) : `${value} at ${Math.round(alpha * 100)}%`;

/** The chain from a token to its raw value, one line per tier. */
function Chain({ path, theme }) {
  const r = resolve(path, theme);
  return (
    <div className="tk-chain tk-mono">
      {r.steps.map((s) => (
        <span key={s} className="tk-chain__step">{s}</span>
      ))}
      <span className="tk-chain__step">{describeValue(r)}</span>
    </div>
  );
}

/** A colour token drawn in one theme, with the chain that produced it. */
function ThemedSwatch({ path, theme }) {
  return (
    <div data-theme={theme} className="tk-themed">
      <div className="tk-swatch" style={{ background: `var(${cssName(path)})` }} />
      <Chain path={path} theme={theme} />
    </div>
  );
}

// ---------------------------------------------------------------------------------------------

/** The three tiers, illustrated with one real chain in each theme. */
export function TierDiagram({ path = 'button.primary.background' }) {
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <div className="tk-tiers">
        <div className="tk-tiers__col">
          <span className="tk-label">Tier 1</span>
          <h3 className="tk-tiers__title">Primitive</h3>
          <p className="tk-tiers__rule">What values exist. A hue family and a lightness step, a pixel on the scale. No meaning, and never read by a component.</p>
          <code className="tk-mono">palette.mint.200</code>
          <code className="tk-mono">dimension.12</code>
        </div>
        <div className="tk-tiers__col">
          <span className="tk-label">Tier 2</span>
          <h3 className="tk-tiers__title">Semantic</h3>
          <p className="tk-tiers__rule">What a value is for. The only tier that changes with the theme: dark and light are two files with the same names.</p>
          <code className="tk-mono">color.accent</code>
          <code className="tk-mono">space.4</code>
        </div>
        <div className="tk-tiers__col">
          <span className="tk-label">Tier 3</span>
          <h3 className="tk-tiers__title">Component</h3>
          <p className="tk-tiers__rule">Which role a component gives each value. Components read these and nothing else, so restyling one never touches another.</p>
          <code className="tk-mono">button.primary.background</code>
          <code className="tk-mono">button.padding.regular</code>
        </div>
      </div>
      <p className="tk-label" style={{ marginTop: 'var(--space-5)' }}>One chain, resolved in each theme</p>
      <div className="tk-pair">
        {THEMES.map((t) => <ThemedSwatch key={t} path={path} theme={t} />)}
      </div>
    </div>
  );
}

/** The primitive palette, one row per hue family, ordered by lightness. */
export function Palette() {
  const families = new Map();
  for (const t of tokens.dark.values()) {
    if (t.path[0] !== 'palette') continue;
    const fam = t.path.length > 2 ? t.path[1] : 'fixed';
    families.set(fam, [...(families.get(fam) ?? []), t]);
  }
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      {[...families].map(([fam, list]) => (
        <div key={fam} className="tk-family">
          <span className="tk-label">{fam}</span>
          <div className="tk-steps">
            {list.map((t) => {
              const path = t.path.join('.');
              const uses = referrers(path, 'dark').length + referrers(path, 'light').length;
              return (
                <div key={path} className="tk-step" title={`${path}: used by ${uses} semantic tokens across both themes`}>
                  <div className="tk-swatch" style={{ background: t.$value }} />
                  <span className="tk-mono">{t.path.slice(fam === 'fixed' ? 1 : 2).join('.')}</span>
                  <span className="tk-mono tk-muted">{t.$value}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

/** The pixel scale, with what refers to each step. Steps off the 4px grid are marked. */
export function DimensionScale() {
  const steps = [...tokens.dark.values()].filter((t) => t.path[0] === 'dimension');
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <table className="tk-table">
        <thead><tr><th>Step</th><th style={{ width: '40%' }}>Size</th><th>Used by</th></tr></thead>
        <tbody>
          {steps.map((t) => {
            const px = parseFloat(t.$value);
            const users = referrers(t.path.join('.'));
            return (
              <tr key={t.path.join('.')}>
                <td className="tk-mono">{t.path[1]}{px % 4 !== 0 && <span className="tk-muted"> off-grid</span>}</td>
                <td><div className={`tk-bar ${px % 4 ? 'tk-bar--off-grid' : ''}`} style={{ width: Math.min(px, 400) }} /></td>
                <td className="tk-mono tk-muted">{users.map((u) => cssName(u.path.join('.')).slice(2)).join(', ') || '—'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Semantic colours under a prefix, each drawn in both themes with its chain. */
export function SemanticColours({ prefix = 'color' }) {
  const list = under(prefix);
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <table className="tk-table">
        <thead><tr><th>Token</th><th>Dark</th><th>Light</th></tr></thead>
        <tbody>
          {list.map((t) => {
            const path = t.path.join('.');
            return (
              <tr key={path}>
                <td style={{ maxWidth: 280 }}>
                  <code className="tk-mono">{cssName(path)}</code>
                  <div className="tk-muted">{firstSentence(t.$description)}</div>
                </td>
                {THEMES.map((th) => <td key={th}><ThemedSwatch path={path} theme={th} /></td>)}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Every composite type style, set in itself. */
export function TypeSpecimen() {
  const styles = under('typography');
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <table className="tk-table">
        <thead><tr><th>Style</th><th>Specimen</th><th>Composed of</th></tr></thead>
        <tbody>
          {styles.map((t) => {
            const name = cssName(t.path.join('.'));
            const v = t.$value;
            const isLabel = t.path.at(-1) === 'label';
            return (
              <tr key={name}>
                <td className="tk-mono">{name}</td>
                <td style={{ font: `var(${name})`, ...(isLabel && { letterSpacing: 'var(--letter-spacing-label)', textTransform: 'uppercase', color: 'var(--text-muted)' }) }}>
                  Pakistan 287/6 (50 ov)
                </td>
                <td className="tk-mono tk-muted">{[v.fontFamily, v.fontSize, v.lineHeight, v.fontWeight].join(' ')}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** A component's tokens: what each one points at, and what that comes to in each theme. */
export function ComponentTokens({ component }) {
  // Only the component tier: chip.mark and tag.dot share a first name with a component but are
  // semantic tokens from another file.
  const list = under(component).filter((t) => t.tier === 'component');
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <table className="tk-table">
        <thead><tr><th>Component token</th><th>Points at</th>{THEMES.map((t) => <th key={t}>{t}</th>)}</tr></thead>
        <tbody>
          {list.map((t) => {
            const path = t.path.join('.');
            const isColour = t.$type === 'color';
            const kit = t.$extensions?.['cricket.tokens']?.kit;
            return (
              <tr key={path}>
                <td>
                  <code className="tk-mono">{cssName(path)}</code>
                  {kit && <div className="tk-mono tk-muted">kit: {kit.selector} {'{'} {kit.property} {'}'}</div>}
                </td>
                <td className="tk-mono">{String(t.$value).replace(/[{}]/g, '')}</td>
                {THEMES.map((th) => {
                  const r = resolve(path, th);
                  return (
                    <td key={th}>
                      <div data-theme={th} className="tk-themed" style={{ minWidth: 0 }}>
                        {isColour && <div className="tk-swatch" style={{ background: `var(${cssName(path)})` }} />}
                        <span className="tk-mono">{describeValue(r)}</span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Counts per tier, read from the source so they never go stale. */
export function TierCounts() {
  const counts = { primitive: 0, semantic: 0, component: 0 };
  for (const t of tokens.dark.values()) counts[tierOf(t.path.join('.'))]++;
  const themed = under('color').length;
  const components = new Set([...tokens.dark.values()].filter((t) => t.tier === 'component' && t.path[0] !== 'focus-indicator').map((t) => t.path[0])).size;
  return (
    <div className="tk-block sb-unstyled" data-theme="dark">
      <div className="tk-tiers">
        {Object.entries(counts).map(([tier, n]) => (
          <div key={tier} className="tk-tiers__col">
            <span className="tk-label">{tier}</span>
            <span style={{ font: 'var(--typography-score)' }}>{n}</span>
            <span className="tk-muted">
              {tier === 'semantic' ? `of which ${themed} colours, defined once per theme` : tier === 'primitive' ? 'shared by both themes' : `across ${components} atoms and the focus ring`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export { Tier };

import { components, primitives, semantic, startsWith } from './tokens.js';
import './blocks.css';

const COLOUR = /^(#|rgba?\()/;
const isColour = (t) => COLOUR.test(t.value) || /^var\(--(core-color|surface|text|accent|border|positive|negative|warning|info)/.test(t.value);

/** One token: a live swatch when it is a colour, its name, what it points at, and why it is there. */
function Row({ token }) {
  return (
    <tr>
      <td className="tk-swatch-cell">
        {isColour(token) ? <span className="tk-swatch" style={{ background: `var(--${token.name})` }} /> : null}
      </td>
      <td className="tk-mono">--{token.name}</td>
      <td className="tk-mono tk-value">{token.value}</td>
      <td>{token.description}</td>
    </tr>
  );
}

function Table({ tokens }) {
  return (
    <div className="tk-block sb-unstyled">
      <table className="tk-table">
        <thead><tr><th /><th>Token</th><th>Value</th><th>What it is for</th></tr></thead>
        <tbody>{tokens.map((t) => <Row key={t.name} token={t} />)}</tbody>
      </table>
    </div>
  );
}

/** The primitive palette: every colour step of one family, dark to light. */
export function Palette() {
  const families = Map.groupBy(primitives.filter((t) => t.name.startsWith('core-color-')), (t) => t.name.split('-')[2]);
  return (
    <div className="tk-block sb-unstyled">
      {[...families].map(([family, steps]) => (
        <div key={family} className="tk-family">
          <p className="tk-label">{family}</p>
          <div className="tk-steps">
            {steps.map((t) => (
              <div key={t.name} className="tk-step" title={`--${t.name}: ${t.value}`}>
                <span className="tk-step__chip" style={{ background: `var(--${t.name})` }} />
                <span className="tk-mono">{t.name.split('-').slice(3).join('-')}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/** Every primitive that is not a colour: space, size, radius, opacity, type, duration. */
export function PrimitiveScales() {
  return <Table tokens={primitives.filter((t) => !t.name.startsWith('core-color-'))} />;
}

/** The semantic tier, optionally one prefix of it (surface-, text-, typography-). */
export function Semantic({ prefix = '' }) {
  return <Table tokens={prefix ? startsWith(semantic, prefix) : semantic} />;
}

/** The component tier, optionally one part's tokens (button-, tag-). */
export function ComponentTokens({ prefix = '' }) {
  return <Table tokens={prefix ? startsWith(components, prefix) : components} />;
}

/** How many tokens each tier holds, counted from the build. */
export function TierCounts() {
  const rows = [['Primitive', primitives.length], ['Semantic', semantic.length], ['Component', components.length]];
  return (
    <div className="tk-block sb-unstyled">
      <table className="tk-table">
        <tbody>{rows.map(([tier, n]) => <tr key={tier}><td>{tier}</td><td className="tk-mono">{n}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

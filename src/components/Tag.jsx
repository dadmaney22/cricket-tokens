import './Tag.css';

/**
 * A small outlined label with a leading mark. The mark and the word carry the meaning together,
 * so colour is never the only signal: a shape survives colour deficiency where a hue does not.
 */
export function Tag({ tone = 'plain', mark, children }) {
  const shown = mark ?? (tone === 'plain' ? 'none' : 'dot');
  return <span className={`tag tag--${tone} tag--mark-${shown}`}>{children}</span>;
}

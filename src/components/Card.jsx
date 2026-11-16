import './Card.css';

/**
 * A container: panel colour, a 1px line, 10px corners, no shadow. A tone swaps the border for a
 * state colour, and a word inside should say the state too.
 */
export function Card({ tone = 'default', title, children }) {
  return (
    <section className={`card card--${tone}`}>
      {title && <h3 className="card__title">{title}</h3>}
      <div className="card__body">{children}</div>
    </section>
  );
}

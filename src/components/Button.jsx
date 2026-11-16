import './Button.css';

/**
 * The button, in six variants and two sizes. Every visual property comes from a `--button-*`
 * component token, so the stylesheet never names a colour, a size or a theme.
 */
export function Button({ variant = 'default', size = 'regular', disabled = false, children, onClick }) {
  return (
    <button type="button" className={`btn btn--${variant} btn--${size}`} disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}

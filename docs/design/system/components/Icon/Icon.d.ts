export interface IconProps {
  /** One of: left right down up search check x plus minus bell gear users user heart smile ball bat gloves dumb trophy clip compare alert undo play pause skip field plan swap dchk dots chat whistle medic mic scope plane bed news cal sun part-cloud cloud rain bad-light swing seam turn bounce cracks thermometer wind clock medal role-opener role-batter role-keeper role-spin-allrounder role-pace-allrounder role-left-arm-spin role-swing-bowler role-fast-bowler role-off-spin role-leg-spin role-seam-bowler conditions reset list grid trend fall edit contract link lines target grip. */
  name: string;
  /** caret 12 (--icon-size-caret: a dropdown caret, a nav arrow), small 13 (--icon-size-small: a status mark, a button's icon), default 16 (--icon-size), tile 20 (--icon-size-tile). A pixel number is still read. Never below 11. */
  size?: "caret" | "small" | "default" | "tile" | number;
  strokeWidth?: number;
  /** Gives the icon an accessible name. Without it the icon is hidden from screen readers, because it sits beside a word. */
  label?: string;
  className?: string;
  style?: React.CSSProperties;
}
/** The 24px line icon set from the concept: 1.7px stroke, round caps and joins, currentColor, at four sizes. */
export declare function Icon(props: IconProps): JSX.Element;

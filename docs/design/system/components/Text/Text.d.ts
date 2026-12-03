export interface TextProps {
  /** The size, face, weight and line. display, headline, name, mini-title, figure and score are the display face (Barlow Condensed 700); the rest are Inter. label is uppercase and tracked. headline (38px) is the one story a screen leads with; name (20px) a title in the name face. */
  role?: "display" | "headline" | "name" | "title" | "heading" | "mini-title" | "body" | "small" | "caption" | "note" | "label" | "micro" | "figure" | "score";
  /** The colour. Defaults to the role's usual tone: caption and small secondary; note, label and micro muted; the rest primary. */
  tone?: "primary" | "secondary" | "muted" | "accent" | "positive" | "warning" | "negative";
  /** The earlier five styles, still read when no role is given: eyebrow, caption, note, secondary, muted. */
  kind?: "eyebrow" | "caption" | "note" | "secondary" | "muted";
  /** The element: span by default; "p", "div" or a heading for a block. */
  as?: string;
  /** A <b> inside is the role's emphasis: 600, with tabular lining figures. */
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}
/** Every piece of type, as one of fourteen roles in one of seven tones. */
export declare function Text(props: TextProps): JSX.Element;

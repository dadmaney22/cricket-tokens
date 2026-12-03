export interface RuleCardProps {
  name: string;
  /** For example "11 of 11". */
  count: string;
  /** ok met, warn close to breaking, bad broken. */
  state?: "ok" | "warn" | "bad";
  status: string;
  description?: string;
  selected?: boolean;
  style?: React.CSSProperties;
}
/** A selection rule and whether it is met: ring and glyph plus a sentence. */
export declare function RuleCard(props: RuleCardProps): JSX.Element;

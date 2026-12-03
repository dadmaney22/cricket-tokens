export interface CheckStripProps {
  title?: string;
  /** One per area. `action` is shown on a failing item, usually a quiet "Fix" button. */
  items: Array<{ area: string; ok: boolean; text: string; action?: React.ReactNode }>;
  style?: React.CSSProperties;
}
/** A row of readiness checks, ready or what to fix. */
export declare function CheckStrip(props: CheckStripProps): JSX.Element;

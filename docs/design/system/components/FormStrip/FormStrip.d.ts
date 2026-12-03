export interface FormStripProps {
  /** Runs in the last 6–8 innings, oldest first. */
  innings?: number[];
  /** HIS OWN average. A fifty is a good day for a number eight and an ordinary one for a number three. */
  standard?: number;
  /** `bars` carries the score in height; `squares` is flatter and fits a table row: the player table's Last 6, the bottom step a ring (`.cm-formsq`). */
  form?: "bars" | "squares";
  figures?: boolean;
  height?: number | string;
  style?: React.CSSProperties;
}
/**
 * What he actually scored, against his own standard. RECORD, so it prints its figures.
 * @startingPoint section="Molecules" subtitle="Form as bars and as graded squares" viewport="700x150"
 */
export declare function FormStrip(props: FormStripProps): JSX.Element;

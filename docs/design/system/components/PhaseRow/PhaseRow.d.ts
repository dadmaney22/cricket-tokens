export interface PhaseRowProps {
  /** "New ball", "Old ball", "Last hour". */
  phase: React.ReactNode;
  /** "Overs 1–15". */
  sub?: React.ReactNode;
  /** The phase in play now: a fill, and the word NOW under its overs. */
  now?: boolean;
  /** The controls: usually two ApproachSliders, pace and spin. */
  children?: React.ReactNode;
  style?: React.CSSProperties;
}
/** One phase of a plan, adjusted in place. */
export declare function PhaseRow(props: PhaseRowProps): JSX.Element;

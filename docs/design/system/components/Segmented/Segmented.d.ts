export interface SegmentedProps {
  /** `reason` greys an option with its reason (SegmentItem's): the arrows stop on it and never choose it. `disabled` is passed over. */
  options?: Array<string | { value: string; label: string; disabled?: boolean; reason?: string; icon?: string }>;
  value?: string;
  label?: string;
  fill?: boolean;
  onChange?: (value: string) => void;
  /** "boxed" (the default) or "pill": a rounded track on a faint ground, rounded segments, a glow under the chosen one. The default is one constant in the part, so it can flip to pill in one place. */
  variant?: "boxed" | "pill";
  style?: React.CSSProperties;
}
/**
 * One question, a few exclusive answers, the answer always on show. The chosen segment is mint.
 * @startingPoint section="Molecules" subtitle="Segmented control with selected and disabled states" viewport="700x120"
 */
export declare function Segmented(props: SegmentedProps): JSX.Element;

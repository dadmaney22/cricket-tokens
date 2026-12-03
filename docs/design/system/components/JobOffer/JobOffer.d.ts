export interface JobOfferProps {
  /** The side's code. Omitted before a side is chosen: the offer is then headed by `label`. */
  team?: string;
  name?: string;
  /** The post and its start: "Head coach, all formats · from 1 Jun 2026". */
  post?: string;
  /** The side's band: Powerhouse, Contender, Rebuild, Minnow. */
  band?: { label: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string };
  /** The board's words, and who says them. */
  quote?: string;
  cite?: string;
  facts?: Array<{ label: string; value: React.ReactNode; sub?: React.ReactNode }>;
  /** Facts not chosen yet, each with the step that fills it. */
  pending?: Array<{ label: string; text: string }>;
  /** Each format: strength 0 to 1 (StarRating) and the side's world ranking. */
  strength?: Array<{ format: string; value: number; rank: string }>;
  /** The board's expectations. */
  objectives?: Array<{ importance: string; tone?: "neutral" | "accent" | "positive" | "negative" | "warning" | "info"; mark?: string; text: string; where?: string }>;
  /** A line under the objectives. */
  note?: string;
  /** The region's name and the heading before a side is chosen. Default "Job offer". */
  label?: string;
  /** Review's form: objectives and strength side by side. */
  wide?: boolean;
  style?: React.CSSProperties;
}
/** The board's offer during career setup: the side, the board's words, strength and expectations. */
export declare function JobOffer(props: JobOfferProps): JSX.Element;

export interface QuoteProps {
  /** The words alone; the part adds the quotation marks. */
  children?: React.ReactNode;
  /** Who said them: required, "Nadia Farooqi", "You, to Asif Mirza", "Shan Masood". */
  by: string;
  /** Where or as what: "The Daily Crease", "broadcaster". */
  source?: string;
  /** When: "Mon 8 Jun". */
  when?: string;
  /** The verb the reader hears before the words: "asks", "wrote", "said". Default "says". */
  says?: string;
  /** lead (a report's headline leading a card: the name role), body (a question: the default) or small (a line quoted in a table, a KeyValues or a list). */
  size?: "lead" | "body" | "small";
  style?: React.CSSProperties;
}
/** Somebody else's words in quotation marks, set as a quotation, attributed under them: never the game's own voice. */
export declare function Quote(props: QuoteProps): JSX.Element;

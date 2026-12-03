export interface RoleSuitabilityProps {
  roles: Array<{ name: string; /** 0 to 5 in halves. */ suits: number }>;
  /** The picked role's name. */
  value?: string;
  onChange?: (name: string) => void;
  style?: React.CSSProperties;
}
/** A list of roles he could fill: a radio to pick, stars for how well he suits, the role name. */
export declare function RoleSuitability(props: RoleSuitabilityProps): JSX.Element;

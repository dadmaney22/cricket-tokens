export interface BrandMarkProps {
  /** Pixels. 64 and up it is stitched; below, the ridge alone. Default 28, the band's. */
  size?: number;
  /** Its name when it stands alone; omitted, it is decoration beside the name. */
  label?: string;
  style?: React.CSSProperties;
}
/** The brand's mark: the ball and its seam, in the accent. An atom; never in a tile. */
export declare function BrandMark(props: BrandMarkProps): JSX.Element;

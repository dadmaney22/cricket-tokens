export interface ScreenFrameProps {
  /** The header band (HeaderBand). */
  header?: React.ReactNode;
  /** A band under the header: the ScoreBand on match day. */
  band?: React.ReactNode;
  /** A tab row: TabBar, or the screen's own. */
  tabs?: React.ReactNode;
  /** A footer bar that stays: FooterBar or PlayFooter. */
  footer?: React.ReactNode;
  /** The body; the only part that scrolls. Usually MainRail. */
  children?: React.ReactNode;
  /** The managed side's code, for the team tint. */
  team?: string;
  /** Names the screen in the body: a new one arrives (motion direction, "Changing screen"). */
  page?: string | number;
  /** How the new screen arrives: "forward" from the right, "back" from the left (the side of the nav item it was reached from, by the header band's order), "rise" fading and lifting (into or out of a match). None draws it in place. */
  travel?: "forward" | "back" | "rise";
  /** "fast" while the match is simulated quickly: every match-day time in the frame halves (--motion-scale). */
  pace?: "fast";
  style?: React.CSSProperties;
}
/** The frame every screen sits in: header, band, tabs, a scrolling body, a footer that stays. */
export declare function ScreenFrame(props: ScreenFrameProps): JSX.Element;

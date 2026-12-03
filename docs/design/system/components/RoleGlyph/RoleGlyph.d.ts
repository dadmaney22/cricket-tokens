export interface RoleGlyphProps {
  /** One of the eleven PlayerArchetype values. */
  archetype?: "Opener" | "TopOrderBatter" | "MiddleOrderBatter" | "WicketKeeperBatter" | "PaceAllRounder" | "SpinAllRounder" | "FastBowler" | "FastMediumBowler" | "OffSpinner" | "LeftArmOrthodox" | "LegSpinner";
  /** Override the composition directly. */
  marks?: Array<"bat" | "pace" | "finger" | "wrist" | "part" | "gloves">;
  /** CanBowl && !IsFrontline — adds the dashed ball. */
  partTime?: boolean;
  /** L only. Right-handers are ~72% of the world, so marking the common case is noise. */
  leftHanded?: boolean;
  /** Batting position. RECORD, not opinion, so where it is known it prints. */
  order?: number;
  size?: number;
  title?: string;
  style?: React.CSSProperties;
}
/**
 * Three marks compose all eleven archetypes. A permanent fact, so NEVER coloured.
 * @startingPoint section="Molecules" subtitle="Bat, ball and gloves composing eleven roles" viewport="700x140"
 */
export declare function RoleGlyph(props: RoleGlyphProps): JSX.Element;

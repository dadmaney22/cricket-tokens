export interface PlayerAvatarProps {
  name?: string;
  /** Overrides the initials taken from the name. */
  initials?: string;
  /** initials: the silhouette and initials, for rows. photo: the portrait slot of a card or profile, a 2px team-colour ring. */
  kind?: "initials" | "photo";
  /** row --avatar-initials, card --avatar-photo, profile --avatar-profile. A pixel number is the earlier prop, still read. */
  size?: "row" | "card" | "profile" | number;
  /** A portrait, for the photo kind, when one exists. */
  src?: string;
  style?: React.CSSProperties;
}
/** A portrait placeholder, and it says so: initials on a neutral mark, or the photo slot. */
export declare function PlayerAvatar(props: PlayerAvatarProps): JSX.Element;

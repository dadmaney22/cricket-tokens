export interface EditStripProps {
  /** What is being edited: "Shaheen Shah Afridi". */
  title: React.ReactNode;
  sub?: React.ReactNode;
  /** What it was before the edit, for a change to the whole thing: "was 7 overs". */
  was?: React.ReactNode;
  /** Leads the head: an Icon name (the bowler's role icon, "role-left-arm-spin") or a node. */
  icon?: React.ReactNode | string;
  /** The icon's words for a screen reader: "Left-arm orthodox spinner". */
  iconLabel?: string;
  /** Labelled controls in a row; a control's `was` sits beside its label: "Length was 8". */
  controls?: Array<{ label: React.ReactNode; control: React.ReactNode; was?: React.ReactNode }>;
  /** What the change does: "His day · 19 overs". */
  outcome?: Array<{ label: React.ReactNode; value: React.ReactNode }>;
  /** Done, Remove: on the head's right. */
  actions?: React.ReactNode;
  style?: React.CSSProperties;
}
/** An in-place editor strip: what, its controls, what the change does. */
export declare function EditStrip(props: EditStripProps): JSX.Element;

export interface PickListProps {
  /** `sub` may be a part, as career setup's reputation is a Tag (item 3, 2026-11-23). */
  items: Array<{ value: string; label: string; sub?: React.ReactNode; icon?: string | React.ReactNode; out?: boolean; group?: string }>;
  value?: string;
  onChange?: (value: string) => void;
  /** "Create new field". Omit for no create button. */
  createLabel?: string;
  onCreate?: () => void;
  /** Each sub under its name rather than on its right: subs too long to share the line (the fields library). */
  stacked?: boolean;
  /** A bound list: role="listbox" with one tab stop, each item a Button row `option`, each headed group a role="group". The screen owns the arrows, Home, End and type-ahead. */
  option?: boolean;
  label?: string;
  style?: React.CSSProperties;
}
/** A library list: pick one to edit beside it, with an optional create action at the end. */
export declare function PickList(props: PickListProps): JSX.Element;

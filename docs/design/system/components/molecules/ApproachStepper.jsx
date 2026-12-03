import React from "react";

/* How hard a batter is told to play, 1 to 5, as a column of cells with a plus above and a minus below
   and the word underneath (Contain, Dry up, Balanced, Attack, All out). At the top step the cells and
   the word turn orange: that is risk, and the word says so. Cells are clickable as well as the buttons,
   which are the IconButton atom, quiet and small as the boards draw them: the same button in every stepper and
   slider. */
const WORDS = ["Contain", "Dry up", "Balanced", "Attack", "All out"];
export function ApproachStepper({ value = 3, min = 1, max = 5, words = WORDS, onChange, label = "Approach", style, ...rest }) {
  const { IconButton } = window.CricketManagerDesignSystem_9ca33b;
  const set = v => onChange && onChange(Math.max(min, Math.min(max, v)));
  const hot = value >= max;
  const cells = [];
  for (let k = 1; k <= max; k++) cells.push(<i key={k} className={k <= value ? "on" : ""} title={words[k - 1]} onClick={() => set(k)} />);
  return <div className="cm-agg" style={style} {...rest}>
    <span className="cm-mlab">{label}</span>
    <IconButton icon="plus" label="More aggressive" size="small" disabled={value >= max} onClick={() => set(value + 1)} />
    <div className={"stk" + (hot ? " hot" : "")}>{cells}</div>
    <IconButton icon="minus" label="Less aggressive" size="small" disabled={value <= min} onClick={() => set(value - 1)} />
    <span className={"w" + (hot ? " hot" : "")}>{words[value - 1]}</span>
  </div>;
}

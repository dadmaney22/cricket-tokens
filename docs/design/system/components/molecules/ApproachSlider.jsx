import React from "react";

/* A batter's approach, Block to Go hard, as a four-step slider that fits a table cell. The colour runs info,
   accent, warning, negative with the word beside it. A batter with no setting of his own shows the team's
   value on a grey track ("Rotate (team plan)", review item 32); moving it gives him his own, and the reset puts him back. The −
   and + are the IconButton atom, quiet and small as the boards draw them: the same button in every stepper
   and slider, and the reset beside them. */
const LEVELS = ["Block", "Rotate", "Attack", "Go hard"];
export function ApproachSlider({ value = 2, team = false, onChange, onReset, label = "Approach", style, ...rest }) {
  const h = React.createElement;
  const { IconButton } = window.CricketManagerDesignSystem_9ca33b;
  const v = Math.max(1, Math.min(4, value));
  const pct = [12.5, 37.5, 62.5, 87.5][v - 1];
  const set = (n) => onChange && onChange(Math.max(1, Math.min(4, n)));
  const word = LEVELS[v - 1] + (team ? " (team plan)" : "");
  return h("span", Object.assign({ className: "cm-apslider l" + v + (team ? " team" : ""), style }, rest),
    h(IconButton, { icon: "minus", label: "Less aggressive", size: "small", disabled: v <= 1, onClick: () => set(v - 1) }),
    h("span", { className: "trk", role: "slider", tabIndex: 0, "aria-label": label, "aria-valuemin": 1, "aria-valuemax": 4, "aria-valuenow": v, "aria-valuetext": word,
      onKeyDown: (e) => { if (e.key === "ArrowLeft" || e.key === "ArrowDown") { set(v - 1); e.preventDefault(); } if (e.key === "ArrowRight" || e.key === "ArrowUp") { set(v + 1); e.preventDefault(); } } },
      h("span", { className: "fill", style: { width: pct + "%" } }), h("span", { className: "thumb", style: { left: pct + "%" } })),
    h(IconButton, { icon: "plus", label: "More aggressive", size: "small", disabled: v >= 4, onClick: () => set(v + 1) }),
    h("span", { className: "w" }, word),
    !team && onReset ? h(IconButton, { icon: "undo", label: label + ": back to the team approach", size: "small", onClick: onReset }) : h("span", { "aria-hidden": "true" }));
}

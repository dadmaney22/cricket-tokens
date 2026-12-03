import React from "react";

/* A small whole number set with − and +: a spell's overs, a field count, a trigger's threshold. The arrow
   keys work on the number; the buttons disable at the limits. The − and + are the IconButton atom,
   quiet and small, as the boards draw them: the same button in every stepper and slider. The `label` names the group AND the
   spinbutton inside it: a screen reader lands on the number, and a role with no name there is read as "spin button". */
export function Stepper({ value = 0, onChange, min = 0, max = 99, unit, label = "Value", style, ...rest }) {
  const h = React.createElement;
  const { IconButton } = window.CricketManagerDesignSystem_9ca33b;
  const set = (n) => onChange && onChange(Math.max(min, Math.min(max, n)));
  return h("span", Object.assign({ className: "cm-stepper", role: "group", "aria-label": label, style }, rest),
    h(IconButton, { icon: "minus", label: "Fewer", size: "small", disabled: value <= min, onClick: () => set(value - 1) }),
    h("b", { tabIndex: 0, role: "spinbutton", "aria-label": label, "aria-valuenow": value, "aria-valuemin": min, "aria-valuemax": max,
      onKeyDown: (e) => { if (e.key === "ArrowUp" || e.key === "ArrowRight") { set(value + 1); e.preventDefault(); } if (e.key === "ArrowDown" || e.key === "ArrowLeft") { set(value - 1); e.preventDefault(); } } }, value),
    h(IconButton, { icon: "plus", label: "More", size: "small", disabled: value >= max, onClick: () => set(value + 1) }),
    unit ? h("span", { className: "u" }, unit) : null);
}

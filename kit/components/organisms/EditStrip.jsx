import React from "react";

/* An editor that opens in place as a strip inside the card it edits: the thing being edited and what it
   was, a row of labelled controls, then what the change does. Tactics · Bowling's spell editor opens under
   the timeline this way, full width, with no side column. `icon` leads the head (the bowler's role icon:
   an Icon name, with `iconLabel` its words, or a node). A control's `was` sits beside its label ("Length
   was 8"), where the change was made; the head's `was` is for a change to the whole thing. */
export function EditStrip({ title, sub, was, icon, iconLabel, controls = [], outcome = [], actions, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const lead = icon ? (typeof icon === "string" ? h(Icon, { name: icon, label: iconLabel, className: "ic" }) : icon) : null;
  return h("div", Object.assign({ className: "cm-editstrip", role: "group", "aria-label": typeof title === "string" ? "Editing " + title : undefined, style }, rest),
    h("div", { className: "hd" }, lead, h("b", null, title), sub ? h("span", { className: "cm-text caption" }, sub) : null, was ? h("span", { className: "was" }, was) : null, actions ? h("span", { className: "act" }, actions) : null),
    controls.length ? h("div", { className: "ctl" }, controls.map((c, i) => h("label", { key: i, className: "f" }, h("span", null, c.label, c.was ? h("small", { className: "was" }, c.was) : null), c.control))) : null,
    outcome.length ? h("div", { className: "out" }, outcome.map((o, i) => h("span", { key: i }, o.label, " ", h("b", null, o.value)))) : null);
}

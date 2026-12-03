import React from "react";

/* THE GLASS RAIL: one panel beside the dock in Sit back, on glass over the scene. A head with the title, a maximise
   button and a close button; a body that scrolls inside itself. It owns no content and no state: the screen says
   which rail is open and whether it is maximised, and puts what the rail holds in `children`.

   `width` is one of three tokens: default (--rail-width, 460), wide (--rail-width-wide, 520: Stats) and table
   (--rail-width-table, 740: Scorecard, so the full table never scrolls sideways). Maximised, it fills the room the
   frame gives it. The width changes over --duration-move and the rail arrives over --duration-enter; under reduced
   motion both are instant (--motion-scale).

   Keyboard (the review's F22): opening moves focus to the head, Escape closes, and the screen returns focus to the
   dock button that opened it. The buttons say what they do and to which panel: "Maximise the Scorecard panel". */
export function GlassRail({ title, width = "default", maximised, onMaximise, onClose, label, children, style, ...rest }) {
  const h = React.createElement;
  const { Surface, Text, IconButton } = window.CricketManagerDesignSystem_9ca33b;
  const head = React.useRef(null);
  React.useEffect(() => { if (head.current) head.current.focus(); }, []);
  const onKeyDown = (e) => {
    if (e.key === "Escape" && onClose) { e.preventDefault(); e.stopPropagation(); onClose(); }
  };
  const tools = [
    onMaximise ? h(IconButton, { key: "max", icon: maximised ? "shrink" : "expand", label: (maximised ? "Restore the " : "Maximise the ") + title + " panel", size: "small", onClick: onMaximise }) : null,
    onClose ? h(IconButton, { key: "close", icon: "x", label: "Close the " + title + " panel", size: "small", onClick: onClose }) : null,
  ];
  return h(Surface, Object.assign({ variant: "glass", as: "section", className: "cm-glassrail w-" + (maximised ? "max" : width), "aria-label": label || title, onKeyDown, style }, rest),
    h("header", { className: "gr-head" },
      h("div", { className: "gr-title", tabIndex: -1, ref: head }, h(Text, { role: "heading", as: "h2" }, title)),
      h("div", { className: "gr-tools" }, tools)),
    h("div", { className: "gr-body", tabIndex: 0, role: "region", "aria-label": title + " panel" }, children));
}

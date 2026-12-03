import React from "react";

/* A dropdown: the game's own floating list, not the operating system's (review items 2 and 37, the user's
   option B). Raised rather than sunken, unlike TextField: a combo box is a control you press, and a text box
   is a hole you type into.

   `inline` is the in-row form, smaller and borderless until hovered, for a dropdown that lives inside a table
   cell, as the tactics table's role pickers do. A full bordered control on every row of a twenty-row table is
   twenty boxes and no data. Its list opens at least --select-inline-panel-width wide, right-aligned to the cell.

   Two variants, closed: regular and inline. `inline` (a boolean) is the earlier way to say variant="inline",
   still read. A filter ("Format", "Period") is a regular Select, never plain text.

   The open list floats over the page (position: fixed, measured from the control), so nothing in the layout
   moves and a card that clips its overflow does not clip the list. It opens below the control, or above it
   when there is no room below. No shadow: the system separates by surface step and border, as Popover does.

   An option may carry a leading mark (`mark.roundel`, a side's code, or `mark.icon`, an Icon name) and a short
   muted note at its right end (`sub`: "In progress"). The closed control shows the chosen option's mark too.
   A list of more than ten options heads its panel with a search row that filters as the manager types.

   Keyboard, the WAI-ARIA select-only combobox: focus stays on the control and the list's focused option is its
   aria-activedescendant. Enter, Space, Alt+Down or Down open; Up and Down move; Home and End jump; typing jumps
   to the first match (or filters, in a searchable list); Enter chooses and closes; Escape closes without
   changing; Tab chooses nothing and closes. A click outside closes.

   `onChange` is called with the chosen option's value, not a DOM event: the control is no longer a native
   select. `value` makes it controlled; `defaultValue` starts an uncontrolled one. */

const SELECT_SEARCH_AFTER = 10;
const SELECT_TYPEAHEAD_MS = 700;
/* The gap under the control, --space-2, read once per document: a computed style is costly, and the panel is placed
   on every render while it is open and on every scroll. */
const selectGap = (el) => {
  const doc = el.ownerDocument;
  if (doc.__cmSelectGap == null) doc.__cmSelectGap = parseFloat(getComputedStyle(doc.documentElement).getPropertyValue("--space-2")) || 4;
  return doc.__cmSelectGap;
};

function selectOption(o) {
  if (typeof o === "string") return { value: o, label: o };
  return { value: String(o.value), label: o.label != null ? o.label : String(o.value), mark: o.mark, sub: o.sub, disabled: !!o.disabled };
}

export function Select({ label, options = [], variant, inline: inlineFlag, id, style, value, defaultValue, onChange, searchable, searchPlaceholder, defaultOpen, disabled, className, placeholder, ...rest }) {
  const h = React.createElement;
  const { Icon, Roundel } = window.CricketManagerDesignSystem_9ca33b;
  const inline = variant === "inline" || (!variant && !!inlineFlag);
  /* The hooks are called on every render, passed id or not: a conditional call changes the order of hooks the
     moment a caller adds or drops an id (React's Rules of Hooks), and strict mode flags it. */
  const generated = React.useId();
  const fieldId = id || generated;
  const listId = fieldId + "-list";
  const labelId = fieldId + "-label";
  const items = options.map(selectOption);
  const [own, setOwn] = React.useState(defaultValue != null ? String(defaultValue) : undefined);
  const current = value != null ? String(value) : own != null ? own : items.length ? items[0].value : undefined;
  const chosen = items.find((o) => o.value === current);
  const canSearch = searchable != null ? !!searchable : items.length > SELECT_SEARCH_AFTER;

  const [open, setOpen] = React.useState(!!defaultOpen);
  const [query, setQuery] = React.useState("");
  const [active, setActive] = React.useState(0);
  /* The ring on the option the keyboard is on shows only while the keyboard is in use, as :focus-visible does:
     opened with the mouse, the chosen option's fill is enough. */
  const [keyed, setKeyed] = React.useState(false);
  const control = React.useRef(null);
  const panel = React.useRef(null);
  const typed = React.useRef({ text: "", at: 0 });

  const shown = canSearch && query
    ? items.filter((o) => o.label.toLowerCase().includes(query.toLowerCase()))
    : items;

  const optionId = (i) => fieldId + "-opt-" + i;
  const openAt = (index) => { setQuery(""); setActive(Math.max(0, index)); setOpen(true); };
  const close = () => { setOpen(false); setQuery(""); };
  const choose = (o) => {
    if (!o || o.disabled) return;
    close();
    if (o.value !== current) {
      if (value == null) setOwn(o.value);
      if (onChange) onChange(o.value);
    }
  };
  const chosenIndex = () => Math.max(0, items.findIndex((o) => o.value === current));
  const match = (text, from) => {
    const t = text.toLowerCase();
    for (let step = text.length === 1 ? 1 : 0; step <= items.length; step++) {
      const i = (from + step) % items.length;
      if (items[i] && items[i].label.toLowerCase().startsWith(t)) return i;
    }
    return -1;
  };
  const typeahead = (key, from) => {
    const now = Date.now();
    const text = (now - typed.current.at < SELECT_TYPEAHEAD_MS ? typed.current.text : "") + key;
    typed.current = { text, at: now };
    return match(text, from);
  };

  /* Placed after every render while open: over the page, under the control, at least its width. The panel's
     containing block is the viewport unless an ancestor is transformed, so the first placement is measured and
     corrected by however far it landed from where it was put. */
  const place = React.useCallback(() => {
    const c = control.current, p = panel.current;
    if (!c || !p) return;
    const gap = selectGap(p);
    const r = c.getBoundingClientRect();
    /* At least the control's width; the inline list at least --select-inline-panel-width too (bundle.css). */
    Object.entries({ "--select-control-width": r.width + "px" }).forEach(([k, v]) => p.style.setProperty(k, v));
    p.style.left = "0px"; p.style.top = "0px";
    const w = p.offsetWidth, ph = p.offsetHeight;
    const vw = document.documentElement.clientWidth || window.innerWidth, vh = window.innerHeight;
    let left = inline ? r.right - w : r.left;
    left = Math.max(gap, Math.min(left, vw - w - gap));
    const below = r.bottom + gap;
    const top = below + ph > vh - gap && r.top - gap - ph > gap ? r.top - gap - ph : below;
    const origin = p.getBoundingClientRect();
    p.style.left = left - origin.left + "px";
    p.style.top = top - origin.top + "px";
  }, [inline]);

  React.useLayoutEffect(() => { if (open) place(); });
  React.useEffect(() => {
    if (!open) return undefined;
    const outside = (e) => {
      if (control.current && control.current.contains(e.target)) return;
      if (panel.current && panel.current.contains(e.target)) return;
      close();
    };
    const move = () => place();
    document.addEventListener("mousedown", outside, true);
    window.addEventListener("resize", move);
    window.addEventListener("scroll", move, true);
    return () => {
      document.removeEventListener("mousedown", outside, true);
      window.removeEventListener("resize", move);
      window.removeEventListener("scroll", move, true);
    };
  }, [open, place]);
  /* The focused option is kept in view as the arrows move it through a list longer than the panel. */
  React.useEffect(() => {
    if (!open || !panel.current) return;
    const el = document.getElementById(optionId(active));
    if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const onKeyDown = (e) => {
    if (rest.onKeyDown) rest.onKeyDown(e);
    if (e.defaultPrevented || disabled) return;
    const k = e.key;
    if (k !== "Tab" && k !== "Escape") setKeyed(true);
    const printable = k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
    if (!open) {
      if (k === "Enter" || k === " " || k === "ArrowDown" || k === "ArrowUp") { e.preventDefault(); openAt(chosenIndex()); return; }
      if (k === "Home") { e.preventDefault(); openAt(0); return; }
      if (k === "End") { e.preventDefault(); openAt(items.length - 1); return; }
      if (printable) {
        e.preventDefault();
        if (canSearch) { setActive(0); setQuery(k); setOpen(true); return; }
        const i = typeahead(k, chosenIndex());
        openAt(i >= 0 ? i : chosenIndex());
      }
      return;
    }
    const last = shown.length - 1;
    if (k === "Escape") { e.preventDefault(); e.stopPropagation(); close(); return; }
    if (k === "Tab") { close(); return; }
    if (k === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); return; }
    if (k === "ArrowUp" && e.altKey) { e.preventDefault(); choose(shown[active]); return; }
    if (k === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); return; }
    if (k === "Home") { e.preventDefault(); setActive(0); return; }
    if (k === "End") { e.preventDefault(); setActive(Math.max(0, last)); return; }
    if (k === "PageDown") { e.preventDefault(); setActive((a) => Math.min(last, a + 10)); return; }
    if (k === "PageUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 10)); return; }
    if (k === "Enter" || (k === " " && !(canSearch && query))) { e.preventDefault(); choose(shown[active]); return; }
    if (canSearch && k === "Backspace") { e.preventDefault(); setQuery((q) => q.slice(0, -1)); setActive(0); return; }
    if (printable) {
      e.preventDefault();
      if (canSearch) { setQuery((q) => q + k); setActive(0); return; }
      const i = typeahead(k, active);
      if (i >= 0) setActive(i);
    }
  };

  const markOf = (o) => !o || !o.mark ? null
    : o.mark.roundel ? h(Roundel, { code: o.mark.roundel, size: "small", "aria-hidden": "true" })
    : o.mark.icon ? h(Icon, { name: o.mark.icon, size: "small" })
    : null;

  const trigger = h("button", Object.assign({}, rest, {
      type: "button",
      id: fieldId,
      ref: control,
      role: "combobox",
      disabled,
      "aria-haspopup": "listbox",
      "aria-expanded": open ? "true" : "false",
      "aria-controls": listId,
      "aria-activedescendant": open && shown.length ? optionId(active) : undefined,
      "data-value": current,
      className: "cm-select" + (inline ? " inline" : "") + (open ? " open" : "") + (className ? " " + className : ""),
      style: inline ? undefined : style,
      onKeyDown,
      onClick: (e) => { if (rest.onClick) rest.onClick(e); if (disabled) return; if (open) close(); else { setKeyed(e.detail === 0); openAt(chosenIndex()); } },
    }),
    markOf(chosen),
    h("span", { className: "v" }, chosen ? chosen.label : (placeholder || "")),
    h(Icon, { name: open ? "up" : "down", size: "caret", className: "cr" }));

  const list = open ? h("div", {
      ref: panel,
      id: listId,
      role: "listbox",
      className: "cm-selpanel" + (inline ? " inline" : ""),
      "aria-labelledby": label ? labelId : undefined,
      "aria-label": label ? undefined : rest["aria-label"],
      onMouseDown: (e) => e.preventDefault(),
    },
    canSearch ? h("div", { className: "sr", "aria-hidden": "true" },
      h(Icon, { name: "search", size: "small" }),
      h("span", { className: query ? "q" : "ph" }, query || searchPlaceholder || "Type to find")) : null,
    h("div", { className: "ops" },
      shown.length ? shown.map((o, i) => h("div", {
          key: o.value,
          id: optionId(i),
          role: "option",
          "aria-selected": o.value === current ? "true" : "false",
          "aria-disabled": o.disabled ? "true" : undefined,
          "data-value": o.value,
          className: "op" + (keyed && i === active ? " act" : "") + (o.value === current ? " on" : ""),
          onClick: () => choose(o),
        },
        markOf(o),
        h("span", { className: "lb" }, o.label),
        o.sub ? h("span", { className: "sb" }, o.sub) : null,
        o.value === current ? h(Icon, { name: "check", size: "small", className: "ck" }) : null))
      : h("div", { className: "none" }, "Nothing matches"))) : null;

  if (inline) return h("span", { className: "cm-selwrap inline", style }, trigger, list);

  return h("div", { className: "cm-selwrap" },
    label ? h("label", { id: labelId, htmlFor: fieldId, className: "cm-sellabel" }, label) : null,
    trigger, list);
}
Select.variants = ["regular", "inline"];

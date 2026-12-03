import React from "react";

/* The button, in seven variants and three sizes, closed. primary is filled mint, ONE per screen: the
   action the screen exists for. emphasis leads without shouting: the accent's subtle tint and its edge
   with the button's ordinary ink, for a lead that is not the one primary action, or a control the size
   of a card where a mint fill would be a slab of colour rather than an emphasis (the Hub's Name the XI,
   the start screen's New game, the Columns panel's Save as a view). default is bordered: the everyday control, and every secondary action
   ("Back", "Bowl first") is this, never ghost text. quiet is text only, for an action beside content
   that must not compete with it. danger is bordered in the negative colour, for an action that loses
   something (Declare, Leave the match). alert is the primary action when a decision is waiting: the
   warm fill, with the waiting thing said in words beside it (ContinueButton). row is a line of a list you
   press to choose it (a field in the library, a chart, a ball in the feed, an action in a row's menu):
   the full width, left-aligned, in the body weight, so a list of them reads as a list and not a stack of
   buttons.

   size is small (a toolbar or a row), regular, or large: the display face at the name size, for the one
   action that moves the season on (the header band's Continue).

   `icon` is an Icon name (or an element) drawn before the label, at the size the button's size takes.
   `caption` is a second line. `selected` is the shared selection state (a row chosen, a cell picked), drawn as the
   selection fill AND exposed: aria-pressed (aria-selected with `option`) unless the caller names the state itself.
   Hover, focus, disabled and selected are the shared states every interactive atom draws the same way
   (bundle.css, "The shared states").

   The block choice: `block` with `align="left"` and a `caption` is one choice of a short list of
   destinations, each a bordered button the full width with its words at the start and one line under
   them saying where it goes (the start screen's New game, Play a single match, Load game). It is the
   default variant laid out, not a variant of its own: the look is the bordered button's.

   A row has two states of its own, both facts about the line rather than about the pointer:
   - `tone="warm"` marks a row that is waiting on the manager (an inbox message that blocks play): the
     warning wash, which stays when the row is also selected, because "this stops play" matters more
     than "you opened this". Its words say so too (a "Blocks" Tag); the wash is never the only signal.
   - `ruled` draws a hairline under the row and squares its corners, for a list read as a ledger (the
     inbox) rather than a menu.

   `option` is a row (or any button) inside a bound list: a list made from data whose one selection the
   list owns (role="listbox" around it; the arrow keys move along it). The row is then role="option" with
   aria-selected, instead of a button with aria-pressed. It draws exactly as a row: the semantics move,
   the look does not (BallFeed, ChartPanel).

   `className` is the composing part's hook for placing the button and laying out what it holds (a
   row's columns, a cell's width), never for its look: the look is the variant's.

   PRESS AND HOLD (`hold`; the user's second motion brainstorm, 2026-11-23, board Subtle tile 7). For a decision that cannot
   be taken back (declaring): `onClick` is taken only after the button has been held for --duration-hold-confirm, by the
   pointer or by Space or Enter. While it is held a fill grows across it; letting go early cancels, and nothing is taken.
   Holding is never the only route. A press that is not held is the confirm step: it calls `confirm` when the screen has its
   own (a confirm dialog), and otherwise arms the button, which then says "Press again to confirm" until a second press takes
   the action: a click, a tap, or Space or Enter, and no hold is needed for it (Escape or leaving it disarms it). Under reduced motion the hold still applies and the fill steps instead of
   growing, because the wait is the safeguard, not the movement. The words carry it for a reader: the button is described
   as "Hold to confirm, or press twice".

   ghost and link are the earlier variants, still read so the parts phase C has not moved yet draw
   unchanged: ghost is default; link keeps its old look until its callers move (a link is the Link atom).
   emphasis was one of them until the user's decision of 2026-10-30 made it a variant of its own. */
const VARIANTS = { primary: "primary", default: "default", quiet: "quiet", danger: "danger", alert: "alert", row: "row", ghost: "default", emphasis: "emphasis", link: "link" };
const SIZES = { small: " sm", regular: "", large: " lg" };

/* `iconEnd` is an Icon after the words (review item 29: "Open statistics" with a trailing right arrow, the way into the full
   charts); `icon` stays the leading one. */
export function Button({ variant = "default", size = "regular", icon, iconEnd, children, caption, block, disabled, align, selected, tone, ruled, option, hold, confirm, armedLabel = "Press again to confirm", onClick, className, style, ...rest }) {
  const h = React.createElement;
  const held = useHold(!!hold && !disabled, onClick, confirm);
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const v = VARIANTS[variant] || "default";
  const cls = "cm-btn cm-st " + v + (SIZES[size] || "") + (block ? " block" : "") + (align === "left" ? " left" : "")
    + (selected ? " sel" : "") + (tone === "warm" ? " warm" : "") + (ruled ? " ruled" : "") + (className ? " " + className : "")
    + (hold ? " hold" + (held.phase === "holding" ? " holding" : held.phase === "armed" ? " armed" : "") : "");
  const glyph = typeof icon === "string" ? h(Icon, { name: icon, size: size === "small" ? "caret" : "small" }) : icon;
  const after = typeof iconEnd === "string" ? h(Icon, { name: iconEnd, size: size === "small" ? "caret" : "small" }) : iconEnd;
  /* `selected` is exposed, not only drawn (the review's B10): an option form says aria-selected, and any other button that
     carries `selected` says aria-pressed, so a reader hears a toggle and its state. A caller that names the state itself (a
     role, aria-checked, aria-current, aria-pressed) keeps its own word. */
  const own = rest.role || rest["aria-pressed"] != null || rest["aria-checked"] != null || rest["aria-current"] != null || rest["aria-selected"] != null;
  const a11y = option ? { role: "option", "aria-selected": !!selected } : selected !== undefined && !own ? { "aria-pressed": !!selected } : null;
  if (hold) {
    const hint = held.hintId;
    /* The description sits beside the button, not in it, so the button's name stays its words. */
    return h(React.Fragment, null,
      h("button", Object.assign({ type: "button", className: cls, disabled, style, "aria-describedby": hint }, a11y, rest, held.handlers),
        h("span", { className: "hf", "aria-hidden": "true" }),
        glyph,
        held.phase === "armed" ? h("span", { className: "hl" }, armedLabel) : caption ? h("span", { className: "hl" }, children, h("small", null, caption)) : h("span", { className: "hl" }, children),
        after || null),
      h("span", { id: hint, className: "cm-sr" }, held.phase === "armed" ? "Press again to confirm." : "Hold to confirm, or press twice."));
  }
  return h("button", Object.assign({ type: "button", className: cls, disabled, onClick, style }, a11y, rest),
    glyph,
    caption ? h("span", null, children, h("small", null, caption)) : children,
    after || null);
}

/* The hold's clock: a timer of --duration-hold-confirm, read from the button's own computed style so the token is the one
   place the time is written. It is input timing (how long a finger stays down), never a fact about the match, and nothing
   waits on it but the one action. */
function holdMs(el) {
  const raw = el ? getComputedStyle(el).getPropertyValue("--duration-hold-confirm").trim() : "";
  const n = parseFloat(raw);
  return !raw || isNaN(n) ? 1200 : raw.endsWith("ms") ? n : n * 1000;
}

function useHold(on, act, confirm) {
  const [phase, setPhase] = React.useState("idle");
  const timer = React.useRef(0);
  const done = React.useRef(false);
  /* A hold key went down on this button and has not come up: a key released here that was pressed elsewhere is not a press. */
  const down = React.useRef(false);
  const live = React.useRef({ act, confirm });
  live.current = { act, confirm };
  const hintId = React.useId();
  React.useEffect(() => () => clearTimeout(timer.current), []);

  /* Armed, the next press is the second one: it starts no hold, which would replace the armed state and arm again. */
  const start = (el) => {
    done.current = false;
    if (!on || timer.current || phase === "armed") return;
    setPhase("holding");
    timer.current = setTimeout(() => {
      timer.current = 0;
      done.current = true;
      setPhase("idle");
      if (live.current.act) live.current.act();
    }, holdMs(el));
  };
  const stop = () => {
    if (!timer.current) return false;
    clearTimeout(timer.current);
    timer.current = 0;
    setPhase("idle");
    return true;
  };
  /* A press that was not held to the end: the confirm step. */
  const press = () => {
    if (done.current) { done.current = false; return; }
    if (phase === "armed") { setPhase("idle"); if (live.current.act) live.current.act(); return; }
    if (live.current.confirm) { live.current.confirm(); return; }
    setPhase("armed");
  };
  const handlers = !on ? {} : {
    onPointerDown: (e) => { if (e.button === 0) start(e.currentTarget); },
    onPointerUp: () => { stop(); },
    onPointerLeave: () => { stop(); },
    onPointerCancel: () => { stop(); },
    /* Every click is a press, a screen reader's included (it clicks without a pointer or a key): the keys' own clicks are
       held back above, so none is counted twice. */
    onClick: () => { press(); },
    onKeyDown: (e) => {
      if (e.key === "Escape" && phase === "armed") { e.preventDefault(); setPhase("idle"); return; }
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (!e.repeat) { down.current = true; start(e.currentTarget); }
    },
    onKeyUp: (e) => {
      if (e.key !== " " && e.key !== "Enter") return;
      e.preventDefault();
      if (!down.current) return;
      down.current = false;
      if (stop() || phase === "armed") press();
      else if (done.current) done.current = false;
    },
    /* A long touch would otherwise raise the context menu in the middle of the hold. */
    onContextMenu: (e) => { e.preventDefault(); },
    onBlur: () => { down.current = false; stop(); if (phase === "armed") setPhase("idle"); },
  };
  return { phase, handlers, hintId };
}
Button.variants = ["primary", "emphasis", "default", "quiet", "danger", "alert", "row"];
Button.sizes = ["small", "regular", "large"];

/* KEYBOARD: the behaviour of the kit's composite widgets, in one place (K3, X-35, the review's B9).

   Not a component: it draws nothing and is not in index.d.ts. It lives here, in the atom every row, tab and
   option is built from, because the parts that need it (twelve widgets and five dialogs) reach each other
   only through window.CricketManagerDesignSystem_9ca33b, and a new file would be a new part. Reached as
   `const { Keyboard } = window.CricketManagerDesignSystem_9ca33b`.

   useRoving(options, props) is the roving tab stop of the WAI-ARIA Authoring Practices: a group is ONE tab
   stop (the selected item, else the one last focused, else the first) and the arrow keys move along it.
   `props` is the part's own rest props; the result is spread onto the group's element AFTER them, and calls
   their onKeyDown, onFocus and ref first, so a screen that passes its own still gets it (a calendar's Page Up
   and Page Down are the screen's: it changes the month, and the grid does not know that).
     selector     the items, as a CSS selector inside the group (disabled ones are skipped; aria-disabled
                  ones are not, as the menu pattern keeps them focusable)
     orientation  "vertical" (Up, Down), "horizontal" (Left, Right) or "both" (a radio group: all four)
     columns      a grid: Left and Right along a row, Up and Down by `columns`, Home and End to the row's
                  ends, Ctrl+Home and Ctrl+End to the first and last item
     flip         swaps Left and Right (a left-hander's pitch is drawn mirrored)
     wrap         the end goes round to the start (tabs, radio groups and menus do; a listbox does not)
     follow       selection follows focus: moving to an item chooses it (radio groups and tabs, where the
                  choice is cheap and the tab stop is always the chosen one). Without it focus moves and
                  Enter or Space chooses, which is a listbox's pattern.
     typeahead    typing letters moves to the next item starting with them
     fallback     a selector for the item that holds the tab stop when none is selected (today's cell)
     root         for one item of a group that is its own part (OptionRow): finds the group from the item
     step         (items, from, key) => an index, to override the movement (the timeline's lanes)
   Enter and Space press an item that is not natively a button, which is what a grid cell or an SVG shape
   needs and a button already does. Nothing here changes how anything is drawn. */
/* What marks an item as the chosen one, in the order it is looked for: a selection beats "this is the current one" (a table's
   striker), which is why the two are separate. */
const PICKED = '[aria-selected="true"],[aria-checked="true"],[aria-pressed="true"]';
const CURRENT = '[aria-current]:not([aria-current="false"])';
const SELECTED = PICKED + "," + CURRENT;
const TABBABLE = 'a[href],button,input,select,textarea,summary,[tabindex]';
const NATIVE = /^(BUTTON|A|INPUT|SELECT|TEXTAREA|SUMMARY)$/;
/* A layout effect where there is a browser (the tab stop is set before the first paint), an ordinary one on a server. */
const useLayout = (fn, deps) => (typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect)(fn, deps);
const enabled = (root, selector) => [...root.querySelectorAll(selector)].filter((el) => !el.disabled);
const press = (el) => el.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
const stopAt = (list, stop) => list.forEach((el) => el.setAttribute("tabindex", el === stop ? "0" : "-1"));
const tabbables = (root) => [...root.querySelectorAll(TABBABLE)].filter((el) => el.tabIndex >= 0 && !el.disabled && !el.closest("[hidden],[inert]"));

function rovingKeys(e, o) {
  const root = o.root ? o.root(e.currentTarget) : e.currentTarget;
  if (!root || e.altKey || e.metaKey) return;
  const list = enabled(root, o.selector);
  const from = list.findIndex((el) => el === e.target || el.contains(e.target));
  if (from < 0) return;
  const k = e.key, n = list.length, cols = o.columns || 0, mode = o.orientation || "vertical", sign = o.flip ? -1 : 1;
  const edge = (i) => (i < 0 ? (o.wrap ? n - 1 : 0) : i >= n ? (o.wrap ? 0 : n - 1) : i);
  let to;
  if (o.step) to = o.step(list, from, k, e);
  if (to === undefined) {
    if (cols) {
      const row = Math.floor(from / cols), side = k === "ArrowRight" ? sign : k === "ArrowLeft" ? -sign : 0;
      if (side) to = Math.floor((from + side) / cols) === row && from + side >= 0 && from + side < n ? from + side : from;
      else if (k === "ArrowDown") to = from + cols < n ? from + cols : from;
      else if (k === "ArrowUp") to = from - cols >= 0 ? from - cols : from;
      else if (k === "Home") to = e.ctrlKey ? 0 : row * cols;
      else if (k === "End") to = e.ctrlKey ? n - 1 : Math.min(row * cols + cols - 1, n - 1);
    } else {
      const next = mode === "vertical" ? "ArrowDown" : mode === "horizontal" ? (sign > 0 ? "ArrowRight" : "ArrowLeft") : null;
      const prev = mode === "vertical" ? "ArrowUp" : mode === "horizontal" ? (sign > 0 ? "ArrowLeft" : "ArrowRight") : null;
      if (mode === "both") {
        if (k === "ArrowDown" || k === (sign > 0 ? "ArrowRight" : "ArrowLeft")) to = edge(from + 1);
        else if (k === "ArrowUp" || k === (sign > 0 ? "ArrowLeft" : "ArrowRight")) to = edge(from - 1);
      } else if (k === next) to = edge(from + 1);
      else if (k === prev) to = edge(from - 1);
      if (k === "Home") to = 0;
      else if (k === "End") to = n - 1;
    }
  }
  if (to === undefined && o.typeahead && k.length === 1 && !e.ctrlKey && k !== " ") {
    const now = Date.now(), ta = root.__typed && now - root.__typed.at < 700 ? root.__typed.text : "";
    const text = (ta + k).toLowerCase();
    root.__typed = { text, at: now };
    const look = (i) => list[i].textContent.trim().toLowerCase().startsWith(text);
    for (let step = text.length === 1 ? 1 : 0; step <= n; step++) { const i = (from + step) % n; if (look(i)) { to = i; break; } }
  }
  if (to === undefined) {
    if ((k === "Enter" || k === " ") && e.target === list[from] && !NATIVE.test(e.target.tagName)) { e.preventDefault(); press(list[from]); }
    return;
  }
  e.preventDefault();
  const el = list[to];
  if (!el) return;
  el.focus();
  if (o.follow && el !== list[from] && !el.matches(SELECTED) && el.getAttribute("aria-disabled") !== "true" && !el.hasAttribute("data-manual")) press(el);
}

function useRoving(o, props) {
  props = props || {};
  const own = React.useRef(null), last = React.useRef(null), chosen = React.useRef(null);
  useLayout(() => {
    const root = own.current;
    if (!root) return;
    const list = enabled(root, o.selector);
    if (!list.length) return;
    const now = list.find((el) => el.matches(PICKED)) || list.find((el) => el.matches(CURRENT)) || (o.fallback ? list.find((el) => el.matches(o.fallback)) : null) || null;
    /* A selection that moved (the screen changed it) takes the tab stop with it. */
    if (now !== chosen.current) { chosen.current = now; last.current = now; }
    const keep = !o.follow && last.current && list.includes(last.current) ? last.current : null;
    stopAt(list, keep || now || list[0]);
  });
  return {
    ref: (el) => { own.current = el; const r = props.ref; if (typeof r === "function") r(el); else if (r) r.current = el; },
    onFocus: (e) => {
      if (props.onFocus) props.onFocus(e);
      const el = e.target.closest && e.target.closest(o.selector);
      if (!el || !own.current || !own.current.contains(el) || el.disabled || o.follow) return;
      last.current = el;
      stopAt(enabled(own.current, o.selector), el);
    },
    onKeyDown: (e) => { if (props.onKeyDown) props.onKeyDown(e); if (!e.defaultPrevented) rovingKeys(e, o); },
  };
}

/* useDialog(ref, options) is what every dialog does (the authoring practices' dialog and menu patterns):
   focus moves in when it opens, Escape closes it, and focus goes back to what opened it when it closes.
     active   false while the dialog is not on screen (a part that is always mounted passes its open flag)
     onClose  called on Escape; without it Escape does nothing and is not swallowed
     trap     Tab and Shift+Tab stay inside (a modal); a popover leaves Tab alone, and the screen decides
              whether leaving it closes it
     focus    "always" (a modal always takes focus), "opener" (a popover or a menu takes it only when
              something was focused to open it, so one drawn open on a page does not steal focus; the
              default) or "none" (a hover card never takes focus)
     restore  false to leave focus where it is on close
   Focus goes to the element marked data-autofocus, else the first tabbable one, else the dialog itself. */
function useDialog(ref, o) {
  o = o || {};
  const live = React.useRef(o);
  live.current = o;
  const active = o.active !== false;
  useLayout(() => {
    const el = ref.current;
    if (!active || !el) return undefined;
    const was = document.activeElement;
    const opener = was && was !== document.body && !el.contains(was) ? was : null;
    if (live.current.focus === "always" || (opener && live.current.focus !== "none")) (el.querySelector("[data-autofocus]") || tabbables(el)[0] || el).focus();
    const onKey = (e) => {
      const c = live.current;
      if (e.key === "Escape" && c.onClose) { e.preventDefault(); e.stopPropagation(); c.onClose(); return; }
      if (e.key !== "Tab" || !c.trap) return;
      const list = tabbables(el), i = list.indexOf(document.activeElement);
      if (!list.length) { e.preventDefault(); el.focus(); }
      else if (e.shiftKey && i <= 0) { e.preventDefault(); list[list.length - 1].focus(); }
      else if (!e.shiftKey && (i < 0 || i === list.length - 1)) { e.preventDefault(); list[0].focus(); }
    };
    el.addEventListener("keydown", onKey);
    return () => {
      el.removeEventListener("keydown", onKey);
      if (live.current.restore !== false && opener && opener.isConnected) opener.focus();
    };
  }, [active]);
}

export const Keyboard = { useRoving, useDialog, rovingKeys, stopAt, enabled, SELECTED };

/* MOTION: the two pieces of the kit's motion that need script (docs/pm/motion-direction.md). Everything else is CSS in
   bundle.css, reading the duration tokens, and the still form comes from the same place: prefers-reduced-motion or the
   root's data-motion="reduced" zero every duration and distance, so these never ask which form is wanted.

   Not a component, as Keyboard is not: it draws nothing, is not in index.d.ts, and lives in this atom for the same reason.
   Reached as `const { Motion } = window.CricketManagerDesignSystem_9ca33b`.

   useChanged(value) counts the times `value` has changed since the part first drew, so a part can restart a CSS
   animation on each change by alternating two classes (`n % 2`): a figure's colour flash. It never delays the value:
   the new figure is drawn at once, and only its colour fades back.

   useIndicator(ref, selector, key) places a tab row's underline on its chosen tab, measured after layout, and lets it
   glide to the next one: it sets --cm-ind-x and --cm-ind-w on the row and the class "glides" once a width is known.
   Until then (a row not yet laid out, or a test with no layout) the chosen tab's own rule is drawn, so the underline is
   never missing.

   useFlip(ref, selector) makes the items inside `ref` (each carrying `data-key`, the thing it stands for: a player)
   glide from where they were to where they are now, over --duration-move, when a re-sort or a move changes their order;
   an item that was not there before fades in over --duration-enter. It measures each item's offsetTop after every
   render, so it is blind to scrolling, and runs the move with the Web Animations API from the old place to the new
   one, which is always drawn: the new order is the page's at once, and the glide only shows the way there. Times are
   read from the tokens on the element, so the reduced-motion override (zero) and the fast-sim scale reach it; at zero
   nothing runs. An item that leaves goes at once. */
function msOf(el, name) {
  const raw = getComputedStyle(el).getPropertyValue(name).trim();
  const n = parseFloat(raw);
  return !raw || isNaN(n) ? 0 : raw.endsWith("ms") ? n : n * 1000;
}

function useFlip(ref, selector) {
  const last = React.useRef(null);
  React.useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const items = Array.from(box.querySelectorAll(selector));
    const now = new Map(items.map((el) => [el.getAttribute("data-key"), el.offsetTop]));
    const before = last.current;
    last.current = now;
    if (!before || typeof box.animate !== "function") return;
    const move = msOf(box, "--duration-move"), enter = msOf(box, "--duration-enter");
    const ease = getComputedStyle(box).getPropertyValue("--ease-out").trim() || "ease-out";
    items.forEach((el) => {
      const key = el.getAttribute("data-key");
      if (!before.has(key)) { if (enter) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: enter, easing: "linear" }); return; }
      const d = before.get(key) - now.get(key);
      if (d && move) el.animate([{ transform: "translateY(" + d + "px)" }, { transform: "none" }], { duration: move, easing: ease });
    });
  });
}

/* useArrivals(keys) says which of a list's items arrived with the latest change: a ball in the commentary, a pip in the
   over, a disc on the pitch map, a line on the wagon wheel. Nothing has arrived on the first draw (a page opened on a
   match in progress draws it as it is). An item stays "new" until the next arrival, so a re-render in between does
   not cut its animation short. It reads which items are there, never when: the moment is the record's. */
function useArrivals(keys) {
  const known = React.useRef(null);
  const latest = React.useRef(new Set());
  const list = keys.map(String);
  React.useLayoutEffect(() => {
    if (!known.current) { known.current = new Set(list); return; }
    const fresh = list.filter((k) => !known.current.has(k));
    if (fresh.length) latest.current = new Set(fresh);
    known.current = new Set(list);
  });
  /* Items not seen before are this change's arrivals; with none, the last change's stay new. */
  const arriving = known.current ? list.filter((k) => !known.current.has(k)) : [];
  return (key) => !!known.current && (arriving.length ? arriving.indexOf(String(key)) >= 0 : latest.current.has(String(key)));
}

function useChanged(value) {
  const seen = React.useRef(value);
  const count = React.useRef(0);
  if (!Object.is(seen.current, value)) { seen.current = value; count.current += 1; }
  return count.current;
}

function useIndicator(ref, selector, key) {
  React.useLayoutEffect(() => {
    const row = ref.current;
    if (!row) return undefined;
    const place = () => {
      const on = row.querySelector(selector);
      const w = on ? on.offsetWidth : 0;
      if (!on || !w) { row.classList.remove("glides"); return; }
      row.style.setProperty("--cm-ind-x", on.offsetLeft + "px");
      row.style.setProperty("--cm-ind-w", w + "px");
      row.classList.add("glides");
    };
    place();
    /* A late font or a resized window moves the tabs: the rule follows them. */
    const watch = typeof ResizeObserver === "function" ? new ResizeObserver(place) : null;
    if (watch) watch.observe(row);
    return () => { if (watch) watch.disconnect(); };
  }, [ref, selector, key]);
}

export const Motion = { useChanged, useIndicator, useFlip, useArrivals, msOf };

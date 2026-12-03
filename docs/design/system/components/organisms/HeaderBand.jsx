import React from "react";

/* The band across the top of every screen. Three forms:
   - BRAND (pass `brand`): before a game exists. The BrandMark atom (28px, the ridge alone) and the name as plain
     display type, nothing else: no areas, no tools, no Continue, no wash, because there is nothing to
     navigate yet (X-12; X-04 built it in the app; published for career setup, U1, 2026-11-03).
   - FULL (pass `main`): history arrows, the team crest (62px circle, a roundel never a crest of the real
     club), a two-row nav in Barlow Condensed 700 22px over 12.5px sub-links, Search, the date and the
     Continue button. The side you manage washes in from the left as ONE gradient.
   - SIMPLE (no `main`): a title, an optional side roundel, a clock and actions, for a page that has no
     nav of its own (a dialog, a preview). Same wash.
   Built from the atoms: the history arrows are bordered IconButtons, the areas SegmentItem's area kind,
   Search a quiet IconButton (open, the TextField), the Continue the ContinueButton molecule, the simple
   title the Text atom.

   The game frame (X-33, 2026-11-03) settled the full form:
   - Search is the band's only tool. No bell: Continue carries the decision count and Hub > Inbox holds
     the list (U0-3). No gear: settings is Office > Settings (U0-14).
   - An area or a link is a string, or { label, count, reason, planned }:
     count   decisions outstanding there (T1 and T2 only, never news). On an area, a warm chip with the
             number after the label, Continue's own colour, since Continue totals them. On a link, a
             small warm dot and no number: the area above already says how many (the user,
             2026-11-03). Either way the name carries the number: an area's is "Selection 2 decisions" (it starts with the
             words and figure drawn, so the name contains what is seen), a link's "Squad, 2 decisions".
     reason  greyed: the place exists but not now. Drawn at the disabled opacity and STILL focusable,
             aria-disabled with the reason as its tooltip and description, because the reason is the
             point (X-11). Greyed is never `disabled`, which would drop it from the keyboard.
     planned the game will have it and does not yet. Drawn exactly as a built link (the user, U0-UI-1);
             it opens its placeholder screen, and its accessible name says "planned".
   - `back` and `forward` are { disabled, reason, name, onClick }: Back on the first screen of a sitting is
     disabled and says "Nothing to go back to". `name` is the arrow's accessible name when the screen knows where
     it goes ("Back to Players"); without it the arrows are "Back" and "Forward".
   - `search` is { open, placeholder, value, onChange, onOpen, onClose }. Open, the field takes the
     search button's place in the band AND the date's, which returns when it closes: at 1280 the band has
     no room for both, and Continue never moves. What it finds is the screen's (X-34).
     With `results` (X-34, 2026-11-03: the SearchResults organism) the field becomes a combobox that controls
     their list: role="combobox", aria-expanded, aria-controls `listId`, aria-autocomplete="list", and
     aria-activedescendant the highlighted row's id, so the focus stays in the field while the arrows
     move the highlight. The results hang under the field, right-aligned to it, so they never cover Continue.
     `label` is the field's accessible name ("Search players, sides, competitions and venues").
     The keys are the part's (X-39): Down and Up move the highlight along the list's options (Down from none to the
     first, Up from none to the last, no going round), Enter presses the highlighted one, Escape calls `onClose` and
     focus goes back to the Search button, as after the close button. A screen that owns the highlight passes
     `onActive` and `activeId`; without them the part holds it and hands it to the results as `activeId`. A new
     `value` clears it.
   - `team={null}` is the manager with NO SIDE (P2-04, 2026-11-03: sacked, waiting for an offer). The crest is an
     empty dashed ring named "No side" and the band draws no wash, since there is no side to wash it with; the
     areas that need a side are greyed with their reason by the screen (`reason`), never hidden.
   - `saved` is the autosave's count (motion direction: the Saved mark). Each new count shows "Saved" by the date: it
     fades in over --duration-fast, holds for --duration-hold and fades out. No toast; a failed save is a Banner. Under
     reduced motion it is shown, then removed, after the same hold. The slot is a polite live region, so a reader hears it. */
const item = x => typeof x === "string" ? { label: x } : x;
const decisions = n => n + (n === 1 ? " decision" : " decisions");
/* An AREA draws its count as a chip after its label, so its name has to START with what is drawn: "Selection 2" is
   contained in "Selection 2 decisions" and is not in "Selection, 2 decisions" (WCAG 2.5.3, label in name; axe's
   label-content-name-mismatch, serious). A LINK draws a dot and no number, so its label alone is what is drawn. */
const named = (x, count, chip) => x.label + (chip && count ? " " + decisions(count) : "") + (x.planned ? ", planned" : "") + (!chip && count ? ", " + decisions(count) : "") + (x.reason ? ", unavailable. " + x.reason : "");

const SEARCH_BUTTON = "Search (Ctrl+F)";

/* The open search's keys (X-39): the highlight along the results' options, and the way out. The focus never leaves
   the field while the highlight moves, so the options are read from the list the field controls, in the order they are
   drawn. */
function useSearch(s) {
  const right = React.useRef(null);
  const restore = React.useRef(false);
  const [own, setOwn] = React.useState(undefined);
  /* A screen that listens, or names the row itself, owns the highlight. */
  const held = !!s.onActive || s.activeId !== undefined;
  const active = held ? s.activeId : own;

  React.useEffect(() => { setOwn(undefined); }, [s.value, s.open]);
  /* Shut at the manager's word, focus goes back to the Search button: the field that had it has gone. */
  React.useEffect(() => {
    if (s.open || !restore.current) return;
    restore.current = false;
    const button = right.current && right.current.querySelector('[aria-label="' + SEARCH_BUTTON + '"]');
    if (button) button.focus();
  }, [s.open]);

  const close = () => { restore.current = true; if (s.onClose) s.onClose(); };
  const options = (field) => {
    const list = field.ownerDocument.getElementById(s.listId || "search-results");
    return list ? [...list.querySelectorAll('[role="option"]')].filter((el) => el.id && !el.disabled && el.getAttribute("aria-disabled") !== "true") : [];
  };
  const onKeyDown = (e) => {
    /* A control inside the results (a filter's open list) that used the key keeps it. */
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || (e.nativeEvent && e.nativeEvent.isComposing)) return;
    if (e.key === "Escape") {
      if (!s.onClose) return;
      e.preventDefault();
      e.stopPropagation();
      close();
      return;
    }
    if (e.target.tagName !== "INPUT" || !s.results) return;
    const list = options(e.target);
    const at = list.findIndex((el) => el.id === active);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!list.length) return;
      const next = list[e.key === "ArrowDown" ? Math.min(at + 1, list.length - 1) : at < 0 ? list.length - 1 : Math.max(at - 1, 0)];
      setOwn(next.id);
      if (s.onActive) s.onActive(next.id);
      if (next.scrollIntoView) next.scrollIntoView({ block: "nearest" });
      return;
    }
    if (e.key === "Enter" && at >= 0) { e.preventDefault(); list[at].click(); }
  };
  const results = !held && own && React.isValidElement(s.results) ? React.cloneElement(s.results, { activeId: own }) : s.results || null;
  return { right, active, close, onKeyDown, results };
}

export function HeaderBand({ brand, team = "PAK", main, active, onMain, subs = [], sub, onSub, back, forward, search, clock, cont, title, side, sideCode, note, actions, saved, style, ...rest }) {
  const h = React.createElement;
  const { Icon, IconButton, MetaLine, SegmentItem, StatusLine, Text, TextField, ContinueButton, Roundel, BrandMark } = window.CricketManagerDesignSystem_9ca33b;
  const s = search || {};
  const found = useSearch(s);
  if (brand) {
    return h("header", Object.assign({ className: "cm-top brand", style }, rest),
      h("span", { className: "cm-brand", role: "img", "aria-label": "Total Cricket" },
        h(BrandMark, { size: 28 }),
        h("span", { className: "nm", "aria-hidden": "true" }, "Total Cricket")));
  }
  const none = team === null;
  const tc = { "--team-color": none ? "transparent" : "var(--team-" + String(team).toLowerCase() + ")" };
  const date = (c) => h("div", { className: "cm-date" }, h("b", null, c.date), h("span", null, c.detail));
  if (!main) {
    return h("header", Object.assign({ className: "cm-top", style: Object.assign({}, tc, { gridTemplateColumns: "auto 1fr auto", padding: "14px 20px" }, style) }, rest),
      sideCode ? h(Roundel, { code: sideCode, large: true }) : h("span", null),
      h("div", { style: { minWidth: 0 } },
        h(Text, { role: "display", as: "div" }, title),
        side || note ? h(Text, { role: "caption", as: "div", style: { marginTop: 4 } }, h(MetaLine, { items: [side, note] })) : null),
      h("div", { className: "cm-right", style: { marginTop: 0 } },
        clock ? date(clock) : null,
        actions));
  }
  const hist = (given, icon, label) => {
    const o = given || {};
    const base = o.name || label;
    return h(IconButton, { icon, label: o.disabled && o.reason ? base + ". " + o.reason : base, variant: "bordered", disabled: o.disabled, onClick: o.onClick });
  };
  const chip = (n) => (n ? h("span", { className: "cm-navcnt", "aria-hidden": "true" }, n) : null);
  return h("header", Object.assign({ className: "cm-top" + (none ? " noside" : ""), style: Object.assign({}, tc, style) }, rest),
    h("div", { className: "cm-hist" }, hist(back, "left", "Back"), hist(forward, "right", "Forward")),
    none ? h("div", { className: "cm-crest none", role: "img", "aria-label": "No side", title: "No side" }) : h("div", { className: "cm-crest", title: team }, team),
    h("div", { className: "cm-navs" },
      h("nav", { className: "cm-nav1", "aria-label": "Areas" }, main.map((raw) => {
        const m = item(raw), grey = !!m.reason;
        return h(SegmentItem, { key: m.label, kind: "area", label: m.label, selected: m.label === active,
          "aria-label": named(m, m.count, true), "aria-disabled": grey || undefined, title: m.reason,
          onClick: () => !grey && onMain && onMain(m.label) },
          m.label + (m.count ? " " : ""), chip(m.count), m.label === "Match day" ? null : h(Icon, { name: "down", size: "caret" }));
      })),
      h("nav", { className: "cm-nav2", "aria-label": "Links" }, subs.map((raw) => {
        const x = item(raw), on = x.label === sub, grey = !!x.reason;
        return h("a", { key: x.label, href: "#", className: on ? "on" : "", "aria-current": on ? "page" : undefined,
          "aria-label": named(x, x.count), "aria-disabled": grey || undefined, title: x.reason,
          onClick: (e) => { e.preventDefault(); if (!grey && onSub) onSub(x.label); } },
          x.label, x.count ? h("span", { className: "cm-navdot", "aria-hidden": "true" }) : null);
      }))),
    h("div", { className: "cm-right", ref: found.right },
      s.open
        ? h("div", { className: "cm-search", role: "search", onKeyDown: found.onKeyDown },
            h(Icon, { name: "search", size: "small" }),
            h(TextField, { "aria-label": s.label || "Search", placeholder: s.placeholder || "Search", value: s.value, onChange: s.onChange, autoFocus: true,
              style: { width: "var(--search-width, 280px)" },
              role: s.results ? "combobox" : undefined, "aria-expanded": s.results ? true : undefined,
              "aria-controls": s.results ? s.listId || "search-results" : undefined,
              "aria-autocomplete": s.results ? "list" : undefined,
              "aria-activedescendant": s.results && found.active ? found.active : undefined }),
            h(IconButton, { icon: "x", label: "Close search", size: "small", onClick: found.close }),
            found.results)
        : h("div", { className: "cm-tools" }, h(IconButton, { icon: "search", label: SEARCH_BUTTON, onClick: s.onOpen })),
      h("span", { className: "cm-savedslot", "aria-live": "polite" }, saved ? h("span", { key: saved, className: "cm-saved" }, h(StatusLine, { tone: "ok" }, "Saved")) : null),
      clock && !s.open ? date(clock) : null,
      cont ? h(ContinueButton, cont) : null));
}

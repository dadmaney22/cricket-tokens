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
             2026-11-03). Either way the name carries the number: "Selection, 2 decisions".
     reason  greyed: the place exists but not now. Drawn at the disabled opacity and STILL focusable,
             aria-disabled with the reason as its tooltip and description, because the reason is the
             point (X-11). Greyed is never `disabled`, which would drop it from the keyboard.
     planned the game will have it and does not yet. Drawn exactly as a built link (the user, U0-UI-1);
             it opens its placeholder screen, and its accessible name says "planned".
   - `back` and `forward` are { disabled, reason, onClick }: Back on the first screen of a sitting is
     disabled and says "Nothing to go back to".
   - `search` is { open, placeholder, value, onChange, onOpen, onClose }. Open, the field takes the
     search button's place in the band AND the date's, which returns when it closes: at 1280 the band has
     no room for both, and Continue never moves. What it finds is the screen's (X-34).
     With `results` (X-34, 2026-11-03: the SearchResults organism) the field becomes a combobox that controls
     their list: role="combobox", aria-expanded, aria-controls `listId`, aria-autocomplete="list", and
     aria-activedescendant `activeId`, the highlighted row's id, so the focus stays in the field while the arrows
     move the highlight. The results hang under the field, right-aligned to it, so they never cover Continue.
     `label` is the field's accessible name ("Search players, sides, competitions and venues").
   - `team={null}` is the manager with NO SIDE (P2-04, 2026-11-03: sacked, waiting for an offer). The crest is an
     empty dashed ring named "No side" and the band draws no wash, since there is no side to wash it with; the
     areas that need a side are greyed with their reason by the screen (`reason`), never hidden. */
const item = x => typeof x === "string" ? { label: x } : x;
const named = (x, count) => x.label + (x.planned ? ", planned" : "") + (count ? ", " + count + (count === 1 ? " decision" : " decisions") : "") + (x.reason ? ", unavailable. " + x.reason : "");

export function HeaderBand({ brand, team = "PAK", main, active, onMain, subs = [], sub, onSub, back, forward, search, clock, cont, title, side, sideCode, note, actions, style, ...rest }) {
  const { Icon, IconButton, SegmentItem, Text, TextField, ContinueButton, Roundel } = window.CricketManagerDesignSystem_9ca33b;
  if (brand) {
    const hh = React.createElement;
    return hh("header", Object.assign({ className: "cm-top brand", style }, rest),
      hh("span", { className: "cm-brand", role: "img", "aria-label": "Total Cricket" },
        hh(window.CricketManagerDesignSystem_9ca33b.BrandMark, { size: 28 }),
        hh("span", { className: "nm", "aria-hidden": "true" }, "Total Cricket")));
  }
  const none = team === null;
  const tc = { "--team-color": none ? "transparent" : "var(--team-" + String(team).toLowerCase() + ")" };
  if (!main) {
    return <header className="cm-top" style={Object.assign({}, tc, { gridTemplateColumns: "auto 1fr auto", padding: "14px 20px" }, style)} {...rest}>
      {sideCode ? <Roundel code={sideCode} large /> : <span />}
      <div style={{ minWidth: 0 }}>
        <Text role="display" as="div">{title}</Text>
        {(side || note) ? <Text role="caption" as="div" style={{ marginTop: 4 }}>{[side, note].filter(Boolean).join(" · ")}</Text> : null}
      </div>
      <div className="cm-right" style={{ marginTop: 0 }}>
        {clock ? <div className="cm-date"><b>{clock.date}</b><span>{clock.detail}</span></div> : null}
        {actions}
      </div>
    </header>;
  }
  const hist = (h, icon, label) => {
    const o = h || {};
    return <IconButton icon={icon} label={o.disabled && o.reason ? label + ". " + o.reason : label} variant="bordered" disabled={o.disabled} onClick={o.onClick} />;
  };
  const chip = n => n ? <span className="cm-navcnt" aria-hidden="true">{n}</span> : null;
  const s = search || {};
  return <header className={"cm-top" + (none ? " noside" : "")} style={Object.assign({}, tc, style)} {...rest}>
    <div className="cm-hist">{hist(back, "left", "Back")}{hist(forward, "right", "Forward")}</div>
    {none ? <div className="cm-crest none" role="img" aria-label="No side" title="No side" /> : <div className="cm-crest" title={team}>{team}</div>}
    <div className="cm-navs">
      <nav className="cm-nav1" aria-label="Areas">{main.map(raw => {
        const m = item(raw), grey = !!m.reason;
        return <SegmentItem key={m.label} kind="area" label={m.label} selected={m.label === active}
          aria-label={named(m, m.count)} aria-disabled={grey || undefined} title={m.reason}
          onClick={() => !grey && onMain && onMain(m.label)}>
          {m.label}{chip(m.count)}{m.label === "Match day" ? null : <Icon name="down" size="caret" />}
        </SegmentItem>;
      })}</nav>
      <nav className="cm-nav2" aria-label="Links">{subs.map(raw => {
        const x = item(raw), on = x.label === sub, grey = !!x.reason;
        return <a key={x.label} href="#" className={on ? "on" : ""} aria-current={on ? "page" : undefined}
          aria-label={named(x, x.count)} aria-disabled={grey || undefined} title={x.reason}
          onClick={e => { e.preventDefault(); if (!grey && onSub) onSub(x.label); }}>{x.label}{x.count ? <span className="cm-navdot" aria-hidden="true" /> : null}</a>;
      })}</nav>
    </div>
    <div className="cm-right">
      {s.open
        ? <div className="cm-search" role="search">
            <Icon name="search" size="small" />
            <TextField aria-label={s.label || "Search"} placeholder={s.placeholder || "Search"} value={s.value} onChange={s.onChange} autoFocus style={{ width: "var(--search-width, 280px)" }}
              role={s.results ? "combobox" : undefined} aria-expanded={s.results ? true : undefined} aria-controls={s.results ? s.listId || "search-results" : undefined}
              aria-autocomplete={s.results ? "list" : undefined} aria-activedescendant={s.results && s.activeId ? s.activeId : undefined} />
            <IconButton icon="x" label="Close search" size="small" onClick={s.onClose} />
            {s.results || null}
          </div>
        : <div className="cm-tools"><IconButton icon="search" label="Search (Ctrl+F)" onClick={s.onOpen} /></div>}
      {clock && !s.open ? <div className="cm-date"><b>{clock.date}</b><span>{clock.detail}</span></div> : null}
      {cont ? <ContinueButton {...cont} /> : null}
    </div>
  </header>;
}

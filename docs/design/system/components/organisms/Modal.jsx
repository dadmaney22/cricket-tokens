import React from "react";

/* Match day's modal: the result (boards 22, 22b), the moments (a wicket, a milestone, a record, a drop, a
   session's end, the innings' end, stumps) and the questions play waits on (who bowls, who goes in next, the
   new ball). A scrim over the screen and a centred panel: the head, the body, and the actions in a raised foot.
   A modal is for an outcome the manager must see before going on, or a question the simulation is blocked on;
   anything that can wait is a Banner or a line in the feed.

   The head: `eyebrow` is the Text atom's label above it ("Result"; the result only, never a moment);
   `roundel` is a side's code, drawn as the large Roundel before the title (the result's winner); `title` is
   the outcome in the display face, a dismissal as the scorecard writes it with runs (balls): "Duckett b
   Shaheen 38 (61)"; `sub` the line under it. `score` puts the score in the head, right of the title behind a
   rule, in the score band's type: { code, value, overs, note } ("PAK", "156/4", "47.6 ov", "Trail by 89").
   Every moment card and question carries it, so the score is always in one place.

   The rows are the result's only: { icon, label, value, aside, figure, sub }, the Icon atom at the start, the
   label as the Text atom's label over the value in 600, and an aside at the end. A moment card or a question
   has no rows: its body (`children`) is the parts a scorecard or a broadcast uses, HawkEye with its caption,
   a one-row DataTable, SpellFigures, a Partnerships row, a FigureLine, a DataTable's caption.

   The foot is a raised band under the body, holding the actions: on a question the suggested answer is the
   primary and names its man ("Send in Mohammad Rizwan"); on an outcome, Continue or Close.

   Keyboard (the authoring practices' modal dialog): focus moves in when it opens, to the first control (the primary action
   in the foot, when the body holds none), Tab and Shift+Tab go round inside it and never reach the screen behind, Escape
   calls `onClose` (a question the simulation is blocked on passes none, and Escape does nothing), and focus returns to
   what had it when the modal closes. It is named by its heading, so a title that is not a string is named too.

   THE EVENT BAND (review items 18, 19, 25, 26, 28, the user's frame B, 2026-11-23). A moment card opens with `band`, one row
   on the moment's subtle wash above the head: the kind of moment as a word in the display face, uppercase, in the tone's
   ink (`kind`: "Wicket", "Dropped", "Hundred", "Lunch", "Stumps", "Innings closed"); then, pushed to the far right, the
   match state (`state`: "2nd session", "Day 2"; "2nd innings", "Powerplay"), `day` when it is given apart, and the clock
   Icon with the time of day (`time`), the items divided by thin strong rules, never a dot. Nothing else: a fact that
   repeats the head is not the band's. Tones: negative (a wicket), warning (a drop), accent (a milestone), info (an
   interval, an innings closed). The word carries the meaning and the colour is the second signal; the clock is
   decorative, the time following it. `compact` sets the title at the card-title size, smaller than a result's headline.

   MOTION (docs/pm/motion-direction.md). Every modal: the scrim fades, the panel fades and lifts. A moment card (one with
   `band`) is the second of two beats: the score band sweeps first, the cause, and the card follows --duration-moment
   later; its facts are already in the band, so nothing waits on it. `beats` is the result's three: the winner line,
   then the margin, then the rows (the player of the match), each fading and lifting in turn; a click or a key anywhere
   on it shows all three at once. Times run by --motion-scale; while the match is simulated quickly the card's delay is
   dropped. Reduced motion: all of it in place at once.

   `ceremony` is one of the rare career moments (a trophy, a job offer, being sacked): the panel lifts in, then its
   headline lands (the settle curve) and the detail and the actions follow, about --duration-ceremony in all. These come a
   handful of times in a career, so they earn the time; a click or a key shows everything at once.

   (Phase G2, 2026-10-29: the head's eyebrow and roundel, the rows' icon and aside. P2-08, 2026-11-02: `score`,
   and the moment cards and questions, with no rows.) */
export function Modal({ eyebrow, roundel, title, sub, score, band, compact, rows, children, actions, onClose, beats, ceremony, width = 460, style, ...rest }) {
  const h = React.createElement;
  const { Icon, Roundel, Text, Keyboard } = window.CricketManagerDesignSystem_9ca33b;
  const box = React.useRef(null);
  const [all, setAll] = React.useState(false);
  const skip = (beats || ceremony) && !all ? { onClickCapture: () => setAll(true), onKeyDownCapture: () => setAll(true) } : null;
  const titleId = React.useId();
  Keyboard.useDialog(box, { onClose, trap: true, focus: "always" });
  const heading = h("h2", { id: titleId }, title);
  const words = [
    eyebrow ? h(Text, { key: "e", role: "label" }, eyebrow) : null,
    roundel ? h("div", { key: "h", className: "hd" }, h(Roundel, { code: roundel, size: "large" }), heading) : h(React.Fragment, { key: "h" }, heading),
    sub ? h("span", { key: "s", className: "dt" }, sub) : null];
  return h("div", { className: "cm-modalwrap" },
    h("div", { className: "cm-scrim", onClick: onClose }),
    h("div", Object.assign({ ref: box, tabIndex: -1, className: "cm-modal" + (compact ? " compact" : "") + (band ? " moment" : "") + (beats ? " beats" : "") + (ceremony ? " ceremony" : "") + ((beats || ceremony) && all ? " all" : ""), role: "dialog", "aria-modal": "true", "aria-labelledby": titleId, style: Object.assign({ width }, style) }, skip, rest),
      band ? h("div", { className: "mband " + (band.tone || "info") },
        h("b", { className: "bk" }, band.kind),
        h("span", { className: "bs" },
          (band.state || []).concat(band.day ? [band.day] : []).map((item, i) => h("span", { key: i, className: "bi" }, item)),
          band.time ? h("span", { className: "bi bt" }, h(Icon, { name: "clock", size: "small" }), band.time) : null)) : null,
      score
        ? h("div", { className: "top mhead" },
            h("div", { className: "tt" }, words),
            h("div", { className: "mscore", "aria-label": score.value + ", " + score.overs + (score.note ? ", " + score.note : "") },
              h("div", { className: "s" }, score.code ? h(Roundel, { code: score.code, size: compact ? "small" : undefined }) : null, h("b", null, score.value)),
              score.overs ? h("span", { className: "ov" }, score.overs) : null,
              score.note ? h("small", null, score.note) : null))
        : h("div", { className: "top" }, words),
      rows && rows.length ? h("div", { className: "rows" }, rows.map((r, i) => h("div", { key: i, className: "row" },
        h("span", { className: "ic" }, r.icon ? h(Icon, { name: r.icon }) : null),
        h("span", { className: "lv" },
          r.label ? h(Text, { role: "label", as: "small" }, r.label) : null,
          h("b", null, r.value),
          r.sub ? h(Text, { role: "caption", as: "small" }, r.sub) : null),
        r.aside == null ? h("span", null)
          : r.figure ? h("b", { className: "as fig" }, r.aside)
          : h(Text, { role: "small", tone: "secondary", className: "as" }, r.aside)))) : null,
      children ? h("div", { className: "mbody" + (score ? " ruled" : "") }, children) : null,
      actions ? h("div", { className: "ft" }, actions) : null));
}

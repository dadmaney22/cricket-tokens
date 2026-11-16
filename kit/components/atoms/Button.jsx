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
   `caption` is a second line. `selected` is the shared selection state (a row chosen, a cell picked).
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

   ghost and link are the earlier variants, still read so the parts phase C has not moved yet draw
   unchanged: ghost is default; link keeps its old look until its callers move (a link is the Link atom).
   emphasis was one of them until the user's decision of 2026-10-30 made it a variant of its own. */
const VARIANTS = { primary: "primary", default: "default", quiet: "quiet", danger: "danger", alert: "alert", row: "row", ghost: "default", emphasis: "emphasis", link: "link" };
const SIZES = { small: " sm", regular: "", large: " lg" };

export function Button({ variant = "default", size = "regular", icon, children, caption, block, disabled, align, selected, tone, ruled, option, onClick, className, style, ...rest }) {
  const h = React.createElement;
  const Icon = window.CricketManagerDesignSystem_9ca33b.Icon;
  const v = VARIANTS[variant] || "default";
  const cls = "cm-btn cm-st " + v + (SIZES[size] || "") + (block ? " block" : "") + (align === "left" ? " left" : "")
    + (selected ? " sel" : "") + (tone === "warm" ? " warm" : "") + (ruled ? " ruled" : "") + (className ? " " + className : "");
  const glyph = typeof icon === "string" ? h(Icon, { name: icon, size: size === "small" ? "caret" : "small" }) : icon;
  const a11y = option ? { role: "option", "aria-selected": !!selected } : null;
  return h("button", Object.assign({ type: "button", className: cls, disabled, onClick, style }, a11y, rest),
    glyph,
    caption ? h("span", null, children, h("small", null, caption)) : children);
}
Button.variants = ["primary", "emphasis", "default", "quiet", "danger", "alert", "row"];
Button.sizes = ["small", "regular", "large"];

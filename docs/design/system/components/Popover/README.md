# Popover

A panel that opens over the screen from the control that asked for it: the team sheet's Columns (6), the conditions reading on Live (17b). A titled head with a close, a body, an optional foot for its actions. The screen positions it by its control; nothing behind it dims, because the manager is still looking at the screen. It closes on Escape (`onClose`) and on its close button. The close is drawn only when there is something to close it with (`onClose`); the title is always drawn: there is no head-less Popover (the user, U0-BUILD-1, 2026-11-03).

**SearchResults carries this head** (X-34, U5-UI-15): the band's search results are an organism of their own, so they are not built on Popover, but their head is Popover's, title and rule, drawn by the same rule in `bundle.css` (`.cm-popover .hd, .cm-sresults > .hd`). Change one and the other moves with it.

## Keyboard

The WAI-ARIA Authoring Practices' **non-modal dialog** pattern: it dims nothing, so it traps nothing.

- **Opening.** When something was focused to open it, focus moves to its first control (the close, in a popover with nothing else to press). A popover drawn open on a page, with nothing focused, takes no focus.
- **Escape** calls `onClose` and focus returns to the control that opened it.
- **Tab** is not trapped: it leaves the popover, and whether leaving closes it is the screen's.

Proved by `src/Cricket.Web/tests/kit/dialogs.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Motion

Fades and drops a short way from its control (`--motion-rise` over `--duration-enter`). It goes at once. Reduced motion: it appears and goes.

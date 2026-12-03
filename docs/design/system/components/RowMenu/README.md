# RowMenu

The actions for one man in a table, opened from his row (click, Enter, or the menu key) rather than a column of buttons per action (X-18). Drawn as the team sheet's boards draw it (P2-07 boards 5, `RowMenu` and `RowMenuRest`):

- **A header naming the man**, in the label style: "Babar Azam · No. 4", "Mir Hamza · reserve".
- **An icon or badge before every action**, so the list can be read by shape: the captain's **C** (a filled badge), the keeper's glyph (`role-keeper`), the new ball with its **1** or **2** (`ball` with `sub`), `swap` for Replace and Add to XI, `up` and `down` for the order, **12** (an outlined badge) for the twelfth man, `user` for View profile.
- **Rules between the groups**: his jobs, then the side, then his profile.
- **An action he cannot take stays listed** with a short reason on the right ("Not a bowler", "Injured"). Its words and icon fade; the reason does not, so it is always readable. It is never hidden. **The reason is in the secondary ink** (P2-09, 2026-11-03): it had been the muted, 3.9:1 on the overlay the menu sits on, where DESIGN.md keeps text somebody reads off the muted. An action he *can* take may carry a note in the same place ("Stand-in", when no fit keeper is left in the pool).

The words are the board's: **Make captain, Set wicketkeeper, First bowler, Second bowler, Replace…, Move up the order, Move down the order, View profile**; for a reserve **Add to XI…, Make 12th man, View profile**. A job already his reads as the job ("Captain", "Already captain").

**A badge's letter is the badge's own**, as a Pip's figure is the pip's: 10px 700 in the filled square, 8.5px in the outlined one, 9px for an icon's subscript. They are marks with a label, sized to the 16px square, not words in a role.

```jsx
<RowMenu title="Babar Azam, No. 4" items={[
  { badge: "C", label: "Make captain" },
  { icon: "role-keeper", label: "Set wicketkeeper" },
  { icon: "ball", sub: "1", label: "First bowler", disabled: true, reason: "Not a bowler" },
  { divider: true },
  { icon: "swap", label: "Replace…" },
]} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **menu** pattern.

- **Opening.** The screen draws the menu when the man's control is pressed. When something was focused to open it, focus moves to the first action; a menu that is merely drawn open on a page takes no focus. When it closes, focus returns to that control.
- **One tab stop** on the action in focus.

| Key | Does |
| --- | --- |
| Down, Up | Move to the next or previous action, going round at the ends |
| Home, End | The first or the last action |
| A letter | The next action whose label starts with the letters typed (the buffer clears after 0.7 s) |
| Enter, Space | Take the action in focus |
| Escape | Calls `onClose` (new, optional): the screen closes the menu and focus returns to the control that opened it |
| Tab | Calls `onClose` as well, and moves on, as the pattern has it |

An action he cannot take is `aria-disabled`, not `disabled`: it stays reachable so its reason is read, and pressing it does nothing. The authoring practices' menu button also opens with Down on the control; that key belongs to the control, which is the screen's.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Motion

Fades and drops a short way from its row (`--motion-rise` over `--duration-enter`). It goes at once.

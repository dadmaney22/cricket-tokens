# AimPitch

The pitch seen end-on as a grid of the game's five lines across (wide outside off, outside off, fourth stump, stumps, leg side) and its six lengths down (full toss, yorker, full, good length, back of a length, short). Click a cell to aim there. The chosen cell is mint with a mint outline.

```jsx
<AimPitch selected={aim} side={side} hand="RHB" onSelect={setAim} onSide={setSide} />
<AimPitch selected={null} side="over" />
```

**Five by six, so nothing is rounded** (the user's decision, 2026-10-30). A bowler's plan has five line values and six length values, and a 3 by 3 grid could not show a fourth-stump yorker without calling it something else. The stumps' column sits under the stumps; the off-side corridors beside it are narrower, as a plan narrows them, and leg side is one corridor. Each length band takes its length tint (`--length-yorker` for the full toss and the yorker, then `--length-full`, `--length-good`, `--length-short`).

Two arrows below the pitch pick over or round the wicket. The caption names the cell and the side in words ("Fourth stump · yorker", "Over the wicket"), so the choice is never colour alone; with `selected={null}` it reads "Bowler's choice". `hand="LHB"` flips the bat and mirrors the lines, so off is always the off side. Used for a batter's target (the live card, Tactics' batter-specific plans) and for a bowler's own plan (Tactics · Bowling, board 10).

## Keyboard

Two groups, each **one tab stop**.

**The thirty cells** are the WAI-ARIA Authoring Practices' **grid** (`role="grid"`, rows of five, `aria-selected` on the chosen cell). Tab lands on the chosen cell, else on the first.

| Key | Does |
| --- | --- |
| Left, Right | Across the lines **as they are drawn**: a left-hander's pitch is mirrored and the arrow still points the way the cell lies |
| Up, Down | By length |
| Home, End | The row's first or last cell |
| Ctrl+Home, Ctrl+End | The first or last cell |
| Enter, Space | Choose the cell in focus |

**Over or round the wicket** is a **radio group** of two: Left or Right moves to the other and chooses it. Pointer and keyboard do the same things; no part of it is a drag.

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

# Button

The button, in seven variants and three sizes: filled mint for the one action a screen exists for, a tint for a lead that is not that one, bordered for everything else, and a row for a line of a list you press.

```jsx
<Button variant="primary">Play on</Button>
<Button variant="emphasis">Name the XI</Button>
<Button>Back</Button>
<Button variant="quiet" icon="undo">Undo</Button>
<Button variant="danger">Declare</Button>
<Button size="small" icon="plus">Add trigger</Button>
<Button variant="alert" size="large">Continue</Button>
<Button variant="row" selected>New ball, 3 slips</Button>
<Button block align="left" caption="Two sides, one game. No career, no season.">Play a single match</Button>
<Button variant="row" ruled tone="warm">Over break. Who bowls the 73rd?</Button>
```

| Variant | Look | For |
|---|---|---|
| `primary` | `--accent` fill, `--text-on-accent` | The one action the screen exists for. At most one per screen |
| `emphasis` | `--accent-subtle` fill, an `--accent-border` edge (`--accent` on hover), `--text-primary` | A lead that is not the one primary action, or a control the size of a card, where a mint fill would be a slab of colour: the Hub's *Name the XI*, the start screen's *New game*, the Columns panel's *Save as a view* |
| `default` | Bordered (`--border-strong`), transparent | Every other action, secondary ones included: "Back", "Bowl first" are this, never ghost text |
| `quiet` | Text only (`--text-muted`) | An action beside content that must not compete with it |
| `danger` | Bordered in `--negative` | An action that loses something: Declare, Leave the match |
| `alert` | `--cta-alert` fill, `--cta-alert-text` | The primary action when a decision is waiting, with the waiting thing said beside it (ContinueButton) |
| `row` | Transparent, `--text-secondary`, `--font-small`, the body weight, full width and left-aligned | A line of a list you press to choose it: a field in the library, a chart, a ball in the feed, an action in a row's menu |

Sizes: `regular` (`--pad-control`, `--font-table`), `small` (`--pad-tight`, `--font-caption`) and `large` (Barlow Condensed 700 at 18px, 46px tall: the header band's Continue). `icon` takes an Icon name, drawn at Icon's `small` in a regular button and `caret` in a small one. The bordered variants (emphasis, default, danger) draw their outline inside the box, so every variant is the same size. Hover, focus, disabled and `selected` are the shared states (the README's "The atoms"); a selected `row` is the one exception, the key fill (`--attr-key-fill`) and 600 with no edge, because a list of outlined boxes stops reading as a list. 7px corners, 600 weight (a row is 4px and the body weight). `className` is the composing part's hook for placing the button and laying out what it holds, never for its look.

**The block choice.** `block`, `align="left"` and a `caption`: one of a short list of destinations (the start screen's New game, Play a single match, Load game, Just watch the world; a country to manage; a saved career). The default variant laid out the full width of its column, the words at the start and a micro line under them (`--font-micro`, 500, three quarters of the ink) saying where it goes. It is not a variant of its own: the look is the bordered button's, so a list of choices reads as a list of buttons, not cards.

**A row's own states**, facts about the line rather than about the pointer:

- `tone="warm"`: a row waiting on the manager (an inbox message that blocks play) takes the warning wash (`--warning-subtle`), and keeps it when selected, because "this stops play" matters more than "you opened this". Its words say so as well (a `warm` Tag reading "Blocks"); the wash is never the only signal.
- `ruled`: a hairline (`--border`) under the row and square corners, for a list read as a ledger (the inbox) rather than a menu.

**In a bound list**, `option`: a list made from data whose one selection the list owns (`role="listbox"` around it, the arrow keys moving along it: BallFeed, ChartPanel) makes each row `role="option"` with `aria-selected`, instead of a button with `aria-pressed`. It draws exactly as a row; only the semantics move. In the app this is the list's generated item drawn as the row (`atoms:ItemList`, kind `Row`).

`ghost` is read as `default`; `link` is an earlier variant, kept until its callers move (a link is the Link atom). `emphasis` was one of the earlier variants until the user's decision of 2026-10-30 made it a variant of its own, drawn as the app drew it: the tint and the accent edge, with the button's ordinary ink rather than the accent's (an accent word on an accent tint read as a second primary). In the app this is `atoms:Button Variant="Emphasis"`.

## Selection is exposed (K3, X-35)

`selected` is drawn as the shared selection fill **and** said: `aria-pressed` (true or false) on a button, `aria-selected` with `option`. A caller that names the state itself (a `role`, `aria-checked`, `aria-current`) keeps its own word and gets no `aria-pressed`. The review's B10; proved by `tests/kit/selection.test.tsx`.

On a filled surface (an edit strip, a footer bar, a raised Surface) a quiet button is drawn in the secondary ink, 8.06:1 on the raised step where the muted ink is 4.23:1; its hover keeps the primary ink.

**Review item 29 (2026-11-23): `iconEnd`.** An Icon after the words, as `icon` is before them: the break page's quiet small *Open statistics* with a trailing `right` arrow, the way into the full charts.

```jsx
<Button variant="quiet" size="small" iconEnd="right">Open statistics</Button>
```

## Motion

**Press and hold** (`hold`): for a decision that cannot be taken back (declaring). `onClick` is taken only after the button is held for `--duration-hold-confirm` (1.2s), by the pointer or Space or Enter, while a warning fill grows across it; letting go early cancels. Holding is never the only route: a press that is not held calls `confirm` (the screen's own confirm dialog), or else arms the button, which says "Press again to confirm" until a second press (Escape or leaving it disarms). The second press takes the action on its release, however it is made (a click, a tap, Space or Enter, a screen reader's click) and starts no new hold. A hold button does not scroll or select under a finger and raises no context menu, so a long touch is a hold. Under reduced motion the hold still applies and the fill steps. Hover, focus and press stay colour only.

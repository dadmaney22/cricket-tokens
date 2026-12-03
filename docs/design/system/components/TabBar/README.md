# TabBar

The screens inside the area the rail has chosen.

```jsx
<TabBar tabs={["Overview","Inbox","Calendar","Press"]} value={tab} onChange={setTab} />
```

A tab row rather than more rail entries, because these change as the area changes and a rail that reorders itself is a rail nobody learns.

**Match day (P2-07):** `size="page"` is a screen's own tab row (Overview · Batting · Bowling · Fields; Live · Scorecard · Stats): Inter at body size, white when current, a mint underline. The default stays the compact row.

## Keyboard

The WAI-ARIA Authoring Practices' **tabs** pattern, with **automatic activation**, as InningsStrip has it: a `tablist` named by `label` ("Sections"), each tab a `tab` with `aria-selected`. The row is **one tab stop**, on the chosen tab (on the first when none is chosen), and Tab leaves it.

| Key | Does |
|---|---|
| Right, Left | Move to the next or previous tab and choose it, going round at the ends |
| Home, End | Choose the first or the last tab |
| Enter, Space | Choose the focused tab |

An `external` tab is focused by the arrows and not chosen, because choosing it opens a window. `aside` stands outside the tablist, a Tab stop of its own. Proved by `src/Cricket.Web/tests/kit/tabBar.test.tsx`; the behaviour is `Keyboard` in `atoms/Button.jsx`.

## Motion

The accent rule glides to the chosen tab over `--duration-move` (placed after layout; the tab's own rule is drawn until then). The content under the row arrives in a TabPanel. Reduced motion: the rule jumps.

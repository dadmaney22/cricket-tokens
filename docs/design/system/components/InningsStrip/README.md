# InningsStrip

Tabs to pick the whole match or one innings on post-match, each innings carrying its side's roundel and score (PAK 287, ENG 301…), then Players and Ratings. The current tab is the TabBar's mint underline. A bound list: a tablist owning the one selection, each tab the SegmentItem's `option` form.

`variant="chips"` is the live scorecard's innings selector (board 14): the same tabs as bordered chips, each the side's roundel, the innings ("1st innings") and its `score` in bold; the chosen one takes the accent's subtle fill and edge, and its score the accent.

```jsx
<InningsStrip value="match" items={[{ value: "match", label: "Summary" }, { value: "pak1", label: "287", code: "PAK" }]} />
<InningsStrip variant="chips" value="pak1" items={[{ value: "pak1", label: "1st innings", score: "163/3", code: "PAK" }]} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **tabs** pattern, with **automatic activation** (the pattern's recommendation when the panel needs no loading, and choosing an innings costs nothing). The strip is **one tab stop**, on the chosen tab.

| Key | Does |
| --- | --- |
| Right, Left | Move to the next or previous tab and choose it, going round at the ends |
| Home, End | Choose the first or the last tab |

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

## Motion

The tabs' accent rule glides to the chosen innings, as TabBar's does. The chips change colour only.

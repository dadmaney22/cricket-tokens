# Segmented

A bordered group with one segment chosen. The chosen segment is filled mint with dark ink and 600 weight.

```jsx
<Segmented label="Speed" options={["Ball", "Over", "Session"]} value={speed} onChange={setSpeed} />
```

One tab stop; arrow keys move the choice. Each option has the radio role. Selected is a fill and a heavier weight, so it survives greyscale. 7px outer corners.

**Match day (P2-07), sixth pass.** When every option has an `icon` (Tactics · Bowling's list or grid), the group draws as small quiet icon buttons, each with its label as accessible name and tooltip. One question still; never a second row of tabs.

**An option with its reason (P2-10, Series, U4, 2026-11-03).** An option may carry `reason`: SegmentItem greys it, focusable, the reason its tooltip and in its name. The arrow keys stop on it so the reason is heard, but never choose it; a `disabled` option is still passed over. Statistics' period, in a career's first season: *Last season* and *Season before*, "No season before 2026 in this career."

## The motion ideation's kit batch

**Pill** (`variant="pill"`, decided 2026-11-23): a rounded track on a faint ground (`--segment-pill-track`), rounded segments with no dividers (`--pad-toggle-pill`), the chosen one filled and glowing softly. The boxed form stays the default; the default is one constant in the part, so if the interface is later made rounder and glassier it flips in one place.

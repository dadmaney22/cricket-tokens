# EmptyState

What a place looks like with nothing in it: a dashed box with one plain line saying what happens now and, when there is one, the action that changes it. Empty is normal, so it never apologises ("No triggers · The team plan applies all day").

```jsx
<EmptyState title="No triggers" action={<Button variant="quiet">Add trigger</Button>}>The team plan applies all day.</EmptyState>
```

## A planned screen

The game frame (X-33, 2026-11-03) gives every screen the game will have but does not yet a working link and a **placeholder screen**, built from parts and nothing else: the ScreenTitle with the link's label, then one EmptyState at the narrative measure, left under the title (the user, 2026-11-03), whose title is **Planned**, whose line says in one sentence what the screen will hold, in the manager's words, and whose action slot carries a plain **Planned** Tag, so the state reads without the colour.

```jsx
<ScreenTitle title="Training" />
<EmptyState title="Planned" action={<Tag>Planned</Tag>} style={{ maxWidth: "var(--measure-narrative)" }}>
  A weekly plan against the fixture list, the drills, and each player's load.
</EmptyState>
```

No unit numbers, no dates, no apology and no "coming soon". The screen's accessible name is "Training, planned". It is not greyed (the link works) and not absent (it will be built); greyed is for a screen that exists but not now, absent for one that never applies to the career.

**Review item 29 (2026-11-23): the one-line form.** `variant="line"` sets the title, the action and the sentence on one line on `--surface-panel` with the dashed `--border-strong` edge: the innings break's *Key moment* while it is unbuilt, with a neutral *Planned* Tag as its action.

```jsx
<EmptyState variant="line" title="Key moment" action={<Tag tone="neutral">Planned</Tag>}>The turning point of an innings will be picked out here (J-8).</EmptyState>
```

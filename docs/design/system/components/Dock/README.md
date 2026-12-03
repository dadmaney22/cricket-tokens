# Dock

The buttons down the left of Sit back, each an icon over a word, on glass. One rail is open at a time.

```jsx
<Dock
  items={[
    { id: "players", label: "Players", icon: "users" },
    { id: "scorecard", label: "Scorecard", icon: "list" },
    { id: "commentary", label: "Commentary", icon: "chat" },
    { id: "tactics", label: "Tactics", icon: "plan" },
    { id: "stats", label: "Stats", icon: "trend" },
    { id: "conditions", label: "Conditions", icon: "conditions" },
  ]}
  value={open}
  onChange={setOpen} />
```

`value` is the id of the rail that is open, or null. Pressing a button opens its rail; pressing the open one closes it: `onChange` is given the id, or null. Each button is a quiet `Button` with `selected`, so the open one carries the system's selection fill (a neutral highlight, not the accent) and says `aria-pressed`. The words are sentence case and in the primary ink: muted text on glass fails contrast over the lighter parts of the scene.

The dock's width is `--dock-width`. It is glass, so it takes the glass tokens and falls back to a solid surface under `prefers-reduced-transparency`.

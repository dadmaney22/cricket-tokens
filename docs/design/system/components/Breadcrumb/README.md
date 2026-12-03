# Breadcrumb

The trail to the current screen: a 12.5px line under the header, mint chevrons between the steps, the last step in the primary text colour.

```jsx
<Breadcrumb trail={["Squad", "Players", "Saud Shakeel"]} onNavigate={go} />
<Breadcrumb trail={["Series", "Fixtures", "Pakistan v England, 1st Test", "Saud Shakeel", "Since 2001"]} />
```

Carried on detail screens, so the band never claims you are on the screen underneath.

**The path taken** (X-33, 2026-11-03): the trail is how the manager got here, not where the item lives. A profile opened from a scorecard reads *Series › Fixtures › Pakistan v England, 1st Test › Saud Shakeel*; opened from Players, *Squad › Players › Saud Shakeel*. The band keeps the area it was opened from lit.

- Every crumb but the last is a link back to that screen, restored as it was (the band's history). It is the Link atom's `on-name` form: the line's own type, the accent and an underline on hover. `onNavigate` gets its `value`, or its label.
- **Past four crumbs** (`max`) the middle ones fold into an ellipsis: the first crumb, `…`, the last two. The ellipsis is a link named "Show 3 more"; pressed, the whole trail shows in place. Nothing opens over the screen.
- The nav is named "Breadcrumb"; the last crumb is `aria-current="page"`. The detail's ScreenTitle repeats the last crumb.

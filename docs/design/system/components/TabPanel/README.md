# TabPanel

What sits under a row of tabs (TabBar, InningsStrip, a page's own Segmented views): the chosen tab's content.

```jsx
<TabBar size="page" tabs={["Live", "Scorecard", "Stats"]} value={tab} onChange={setTab} />
<TabPanel view={tab}>{content}</TabPanel>
```

## Motion

When `view` changes the new content arrives, fading and rising `--motion-rise` over `--duration-enter`, while the tab's rule glides above it (docs/pm/motion-direction.md, "Tabs within a screen"). Under reduced motion it is drawn in place. It is a plain block with no space or ink of its own, because a box that moves needs one.

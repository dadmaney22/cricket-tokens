# ColumnsPanel

Which columns a player table shows, grouped as Player info, Batting, Bowling and Fielding, opened from the ViewBar's Columns button. A column the game cannot fill yet (stumpings, run-outs) stays listed, disabled, with "not counted yet": never hidden.

```jsx
<ColumnsPanel title="Columns, Combined" groups={[{ label: "Fielding", items: [{ label: "Catches", checked: true }, { label: "Stumpings", disabled: true, reason: "not counted yet" }] }]} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **non-modal dialog** pattern, as the Popover.

- **Opening.** When something was focused to open it, focus moves to the first control.
- **Escape** calls `onClose`; focus returns to the control that opened it.
- **Tab** goes through the columns in order and is not trapped. **Space** toggles the column in focus (the Checkbox atom's own).

Proved by `src/Cricket.Web/tests/kit/dialogs.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

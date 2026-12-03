# RoleSuitability

Roles he could fill. Each row has a radio to pick it, a star rating of how well he suits it (gold on a grey track, in halves), and the role name. Each row is the Button atom's `row`; the picked one is a row's selection with a filled mint radio.

```jsx
<RoleSuitability roles={[{name:"Middle-order anchor",suits:4}]} value={role} onChange={setRole} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **radio group** pattern. The group is **one tab stop**: Tab lands on the chosen role (the first when none is chosen), and the next Tab leaves the group.

| Key | Does |
| --- | --- |
| Down or Right | Move to the next one **and choose it**, going round from the last to the first |
| Up or Left | Move to the previous one and choose it, going round |
| Home, End | Choose the first or the last |
| Space | Choose the one in focus (a no-op when it is already chosen) |

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

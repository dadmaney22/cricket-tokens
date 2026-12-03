# PictureChoice

Choose one of a few options by its picture: each card shows a small drawing of what you get, above its name and one fact. Used for the captain's style on Tactics · Fields (All-out attack to Ring field), where the shape of the field says more than a word. Keep it to five or fewer.

```jsx
<PictureChoice label="Captain's style" value="bal" options={[{ value: "bal", label: "Balanced", sub: "2 close, 2 out", picture: <Ground size={44} /> }]} />
```

## Keyboard

The WAI-ARIA Authoring Practices' **radio group** pattern. The group is **one tab stop**: Tab lands on the chosen card (the first when none is chosen), and the next Tab leaves the group.

| Key | Does |
| --- | --- |
| Down or Right | Move to the next one **and choose it**, going round from the last to the first |
| Up or Left | Move to the previous one and choose it, going round |
| Home, End | Choose the first or the last |
| Space | Choose the one in focus (a no-op when it is already chosen) |

Proved by `src/Cricket.Web/tests/kit/keyboard.test.tsx` through the part itself, in React strict mode, with axe-core finding no serious or critical violation. The behaviour is `Keyboard` in `atoms/Button.jsx`; nothing in it changes how the part is drawn.

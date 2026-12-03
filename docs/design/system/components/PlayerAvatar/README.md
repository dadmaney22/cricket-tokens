# PlayerAvatar

A portrait placeholder, and it says so: the plan's Avatar atom, under its existing name.

```jsx
<PlayerAvatar name="Ben Duckett" />
<PlayerAvatar name="Babar Azam" kind="photo" size="card" />
<PlayerAvatar name="Babar Azam" kind="photo" size="profile" />
```

Two kinds and three sizes, closed. `initials` is a neutral silhouette on a tinted disc with the initials over it, for rows and lists. `photo` is the portrait slot of a card head or a profile: a 2px ring in the team colour holding the picture when `src` is given, the initials until then. Sizes: `row` (`--avatar-initials`, 26px), `card` (`--avatar-photo`, 52px), `profile` (`--avatar-profile`, 56px).

There are no portrait assets anywhere in the source; this is deliberately generic and not a likeness. Replace the marks when real portraits exist: every part that shows a face calls this one. In the app: `Border.Avatar`, `Border.Avatar.photo`.

# Link

Text that goes somewhere: a small destination, or a player's name that opens his profile.

```jsx
<Link onClick={openFeed}>Commentary</Link>
<Text role="mini-title"><Link variant="on-name" onClick={openProfile}>Babar Azam</Link></Text>
```

`default` is the accent at the caption size, semibold, underlined on hover: "See all", "Open the squad", "Commentary". `on-name` inherits the size, face and colour of the line it sits in, and turns accent and underlined on hover, so a table of names is not a table of links until the pointer asks. With `href` it is an anchor; without, a button, so it takes focus and the keyboard either way. In the app: `Button.Link` and `Button.Link.CardName`.
